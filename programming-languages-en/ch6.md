# Chapter 6: A Working Tree-Walking Interpreter for Lox


Five chapters in, we have built every piece in isolation: a lexer that tokenizes source code (Ch 3), a Pratt parser that builds an AST (Ch 3), an AST representation discussion plus a resolver that decides which variable each name refers to (Ch 4), and a function-and-closure runtime (Ch 5). In this chapter we assemble these pieces into a complete tree-walking interpreter for Lox-like (Workflow #4), add classes with single inheritance to round out the language, run our reference programs (`fib`, the counter, a small game-loop), and pause to reflect on what tree-walking gives us and what it costs.


By the end of this chapter, you will have a working dynamically typed programming language. That is a non-trivial milestone. Many programmers go their entire careers without building one; you will have done it in six chapters. Take a moment to feel the achievement before we move on to type systems in Part IV.


## 6.1 The Interpreter's Spine


Our interpreter is a class with one main method (`interpret`) and a dispatch method per AST node type. The dispatch follows the *Visitor pattern* in spirit (the interpreter has `visit_X_stmt` and `visit_X_expr` methods for each AST node kind), but in Python we can use `isinstance` checks directly without the formal visitor ceremony.


```
class Interpreter:
    def __init__(self):
        self.globals = Environment()
        self.environment = self.globals
        self.locals = {}  # AST node -> distance (from resolver)

        # Native functions
        self.globals.define("clock", NativeFunction(0, lambda args: time.time()))
        self.globals.define("print", NativeFunction(1, lambda args: print(stringify(args[0]))))

    def interpret(self, statements):
        try:
            for statement in statements:
                self.execute(statement)
        except RuntimeError as e:
            runtime_error(e)

    def execute(self, stmt):
        method_name = f"visit_{type(stmt).__name__.lower()}_stmt"
        method = getattr(self, method_name)
        method(stmt)

    def evaluate(self, expr):
        method_name = f"visit_{type(expr).__name__.lower()}_expr"
        method = getattr(self, method_name)
        return method(expr)

    def execute_block(self, statements, environment):
        previous = self.environment
        try:
            self.environment = environment
            for stmt in statements:
                self.execute(stmt)
        finally:
            self.environment = previous

    def resolve(self, expr, depth):
        self.locals[expr] = depth
```


The structure has a few features worth pointing out:


- `globals` is the outermost environment, where built-ins live.
- `environment` is the *current* environment as we execute. It changes when we enter blocks, function bodies, or method calls.
- `locals` is the resolver's annotation: a mapping from AST nodes (specifically `Variable` and `Assign` nodes) to the lexical distance the resolver computed.
- `execute` dispatches statements; `evaluate` dispatches expressions; both use Python's `getattr` to find the right method.
- `execute_block` saves the current environment, runs the statements in the given new environment, then restores. This is how scope changes are managed.


The whole interpreter is then just the collection of `visit_*` methods. Each is a few lines.


## 6.2 Evaluating Expressions


The expression visitors compute values from AST nodes. They are the simplest part of the interpreter.


```
def visit_literal_expr(self, expr):
    return expr.value

def visit_grouping_expr(self, expr):
    return self.evaluate(expr.expression)

def visit_unary_expr(self, expr):
    right = self.evaluate(expr.right)
    if expr.operator.type == TokenType.MINUS:
        check_number_operand(expr.operator, right)
        return -float(right)
    if expr.operator.type == TokenType.BANG:
        return not is_truthy(right)
    raise RuntimeError("Unreachable.")

def visit_binary_expr(self, expr):
    left = self.evaluate(expr.left)
    right = self.evaluate(expr.right)
    op = expr.operator.type

    if op == TokenType.PLUS:
        if isinstance(left, float) and isinstance(right, float):
            return left + right
        if isinstance(left, str) and isinstance(right, str):
            return left + right
        raise RuntimeError("Operands must be two numbers or two strings.")
    if op == TokenType.MINUS:
        check_number_operands(expr.operator, left, right)
        return float(left) - float(right)
    if op == TokenType.STAR:
        check_number_operands(expr.operator, left, right)
        return float(left) * float(right)
    if op == TokenType.SLASH:
        check_number_operands(expr.operator, left, right)
        return float(left) / float(right)
    if op == TokenType.GREATER:
        check_number_operands(expr.operator, left, right)
        return float(left) > float(right)
    # ... and so on for &#x3C;, >=, &#x3C;=, ==, !=

    raise RuntimeError("Unreachable.")
```


The expression evaluation is straightforward: evaluate sub-expressions, apply the operator. Type checks happen at runtime (the `check_number_operands` helper throws if either is not a number).


For Lox-like, our type rules are:


- `+` works on two numbers (addition) or two strings (concatenation); any other combination is an error.
- All other arithmetic operators (`-`, `*`, `/`) work only on two numbers.
- Comparison operators (`&#x3C;`, `>`, `&#x3C;=`, `>=`) work only on two numbers.
- `==` and `!=` work on any two values; different types are unequal.


The "truthiness" function decides what counts as truthy for `if`, `while`, and `!`:


```
def is_truthy(value):
    if value is None:
        return False
    if isinstance(value, bool):
        return value
    return True  # everything else (numbers, strings, functions, classes) is truthy
```


This matches Ruby's truthiness rules (only `nil` and `false` are falsy). Different languages choose differently: Python treats empty collections, zero, and empty strings as falsy too; JavaScript treats `0`, `""`, `NaN`, `null`, `undefined` as falsy. Lox-like keeps it simple.


### Variable References and Assignment


These are the methods that consult the resolver's annotations.


```
def visit_variable_expr(self, expr):
    return self.look_up_variable(expr.name, expr)

def look_up_variable(self, name, expr):
    distance = self.locals.get(expr)
    if distance is not None:
        return self.environment.get_at(distance, name.lexeme)
    return self.globals.get(name)

def visit_assign_expr(self, expr):
    value = self.evaluate(expr.value)
    distance = self.locals.get(expr)
    if distance is not None:
        self.environment.assign_at(distance, expr.name, value)
    else:
        self.globals.assign(expr.name, value)
    return value
```


If the resolver recorded a distance, we use it for direct lookup via `get_at` and `assign_at`:


```
class Environment:
    # ... earlier methods ...

    def ancestor(self, distance):
        env = self
        for _ in range(distance):
            env = env.parent
        return env

    def get_at(self, distance, name):
        return self.ancestor(distance).values[name]

    def assign_at(self, distance, name, value):
        self.ancestor(distance).values[name.lexeme] = value
```


`get_at` walks exactly `distance` parents and looks up by direct dict access, with no chain-walking and no "is it here? no, check parent" loop. This is the resolver's gift to performance.


If the resolver didn't record a distance, the variable is global; we look it up in `self.globals`.


### Logical Operators (`and` / `or`)


Logical operators are special because they *short-circuit*: `a or b` doesn't evaluate `b` if `a` is truthy; `a and b` doesn't evaluate `b` if `a` is falsy. They also return one of their operands (not just `true`/`false`), enabling the Pythonic idiom `result = x or default`.


```
def visit_logical_expr(self, expr):
    left = self.evaluate(expr.left)
    if expr.operator.type == TokenType.OR:
        if is_truthy(left):
            return left
    else:  # AND
        if not is_truthy(left):
            return left
    return self.evaluate(expr.right)
```


If we evaluated both sides eagerly (like arithmetic), we'd lose short-circuiting. That's the reason logical operators get their own `Logical` AST node distinct from `Binary`, so we can evaluate them differently.


## 6.3 Evaluating Statements


Statements drive execution. They include declarations, control flow, and side-effects like printing.


```
def visit_expression_stmt(self, stmt):
    self.evaluate(stmt.expression)

def visit_print_stmt(self, stmt):
    value = self.evaluate(stmt.expression)
    print(stringify(value))

def visit_var_stmt(self, stmt):
    value = None
    if stmt.initializer is not None:
        value = self.evaluate(stmt.initializer)
    self.environment.define(stmt.name.lexeme, value)

def visit_block_stmt(self, stmt):
    self.execute_block(stmt.statements, Environment(parent=self.environment))

def visit_if_stmt(self, stmt):
    if is_truthy(self.evaluate(stmt.condition)):
        self.execute(stmt.then_branch)
    elif stmt.else_branch is not None:
        self.execute(stmt.else_branch)

def visit_while_stmt(self, stmt):
    while is_truthy(self.evaluate(stmt.condition)):
        self.execute(stmt.body)

def visit_function_stmt(self, stmt):
    function = LoxFunction(stmt, self.environment, is_initializer=False)
    self.environment.define(stmt.name.lexeme, function)

def visit_return_stmt(self, stmt):
    value = None
    if stmt.value is not None:
        value = self.evaluate(stmt.value)
    raise Return(value)
```


Block execution creates a new environment with the current one as parent, then runs the statements in that new environment, then restores. This is how lexical scope is mechanically implemented.


The `while` loop is a direct host-language `while` loop; we re-evaluate the condition each iteration. Simple and slow; bytecode VMs (Ch 15) will optimize this away into a tight opcode loop.


`Return` is the exception class we use to unwind to the enclosing function call.


### `for` as Syntactic Sugar


We don't write a `visit_for_stmt` method. Instead, the parser desugars `for` into a `while` loop wrapped in a block:


```
for (var i = 0; i &#x3C; 10; i = i + 1) print i;
```


is parsed as:


```
{
  var i = 0;
  while (i &#x3C; 10) {
    print i;
    i = i + 1;
  }
}
```


This is the classic "desugar at parse time" trick: complicated surface syntax becomes a combination of simpler core constructs, and the interpreter only needs to understand the core constructs. C, JavaScript, and many other languages do this internally too; the AST after parsing is usually simpler than the surface grammar suggests.


## 6.4 Classes and Single Inheritance


Lox-like has classes. They're simpler than what production languages offer, but they exhibit the central mechanisms: instances, methods, `this`, single inheritance, `super`.


The grammar:


```
classDecl → "class" IDENTIFIER ( "&#x3C;" IDENTIFIER )? "{" function* "}" ;
```


A class declaration: the keyword `class`, the class name, optionally `&#x3C; Parent` to inherit, a block of method definitions.


The AST:


```
class ClassStmt:
    def __init__(self, name, superclass, methods):
        self.name = name           # Token
        self.superclass = superclass  # Variable or None
        self.methods = methods     # list of FunctionStmt
```


### Runtime Classes


A class at runtime is a callable object that, when called, instantiates a new instance. The instance has fields (a name -> value dict) and a way to look up methods by name.


```
class LoxClass(LoxCallable):
    def __init__(self, name, superclass, methods):
        self.name = name
        self.superclass = superclass  # LoxClass or None
        self.methods = methods         # name -> LoxFunction

    def find_method(self, name):
        if name in self.methods:
            return self.methods[name]
        if self.superclass is not None:
            return self.superclass.find_method(name)
        return None

    def arity(self):
        initializer = self.find_method("init")
        return initializer.arity() if initializer else 0

    def call(self, interpreter, arguments):
        instance = LoxInstance(self)
        initializer = self.find_method("init")
        if initializer is not None:
            initializer.bind(instance).call(interpreter, arguments)
        return instance

    def __repr__(self):
        return self.name


class LoxInstance:
    def __init__(self, klass):
        self.klass = klass
        self.fields = {}

    def get(self, name):
        if name.lexeme in self.fields:
            return self.fields[name.lexeme]
        method = self.klass.find_method(name.lexeme)
        if method is not None:
            return method.bind(self)
        raise RuntimeError(f"Undefined property '{name.lexeme}'.")

    def set(self, name, value):
        self.fields[name.lexeme] = value

    def __repr__(self):
        return f"{self.klass.name} instance"
```


A class is created at runtime by the interpreter's `visit_class_stmt` method:


```
def visit_class_stmt(self, stmt):
    superclass = None
    if stmt.superclass is not None:
        superclass = self.evaluate(stmt.superclass)
        if not isinstance(superclass, LoxClass):
            raise RuntimeError("Superclass must be a class.")

    self.environment.define(stmt.name.lexeme, None)

    if superclass is not None:
        self.environment = Environment(parent=self.environment)
        self.environment.define("super", superclass)

    methods = {}
    for method in stmt.methods:
        is_init = method.name.lexeme == "init"
        function = LoxFunction(method, self.environment, is_initializer=is_init)
        methods[method.name.lexeme] = function

    klass = LoxClass(stmt.name.lexeme, superclass, methods)

    if superclass is not None:
        self.environment = self.environment.parent

    self.environment.assign(stmt.name, klass)
```


Several things going on:


1. The class name is defined (with value `None`) *before* its methods are processed. This allows methods to reference the class by name (for static-style invocations, or for the class type to be visible to recursive methods).


2. If there's a superclass, we wrap the current environment in a new one with `super` bound to the superclass. Methods defined in this scope will close over `super`, so they can use it to look up parent methods.


3. We create a `LoxFunction` for each method, marking the `init` method as the initializer (special: returns `this` instead of `nil` if no explicit return).


4. We pop the `super` environment (if any) and assign the class object to the class name in the outer environment.


The `bind` method on `LoxFunction` creates a copy of the function with `this` bound in its environment:


```
class LoxFunction(LoxCallable):
    def __init__(self, declaration, closure, is_initializer):
        self.declaration = declaration
        self.closure = closure
        self.is_initializer = is_initializer

    def bind(self, instance):
        environment = Environment(parent=self.closure)
        environment.define("this", instance)
        return LoxFunction(self.declaration, environment, self.is_initializer)

    def call(self, interpreter, arguments):
        environment = Environment(parent=self.closure)
        for param, arg in zip(self.declaration.params, arguments):
            environment.define(param.lexeme, arg)
        try:
            interpreter.execute_block(self.declaration.body, environment)
        except Return as ret:
            if self.is_initializer:
                return self.closure.get_at(0, "this")
            return ret.value
        if self.is_initializer:
            return self.closure.get_at(0, "this")
        return None
```


`bind` is what makes method calls work: when you write `instance.greet()`, the interpreter looks up `greet` on the class, calls `bind(instance)` to get a copy of `greet` with `this` set to `instance`, then calls that. Inside the body, `this` is in scope (via the closure chain).


### Property Access and Assignment


`instance.x` and `instance.x = value` are handled by `Get` and `Set` AST nodes:


```
def visit_get_expr(self, expr):
    obj = self.evaluate(expr.object)
    if isinstance(obj, LoxInstance):
        return obj.get(expr.name)
    raise RuntimeError("Only instances have properties.")

def visit_set_expr(self, expr):
    obj = self.evaluate(expr.object)
    if not isinstance(obj, LoxInstance):
        raise RuntimeError("Only instances have fields.")
    value = self.evaluate(expr.value)
    obj.set(expr.name, value)
    return value
```


The `LoxInstance.get` method first checks fields, then falls through to method lookup on the class. If a field and a method have the same name, the field wins (the "fields shadow methods" rule, common in dynamic OO languages).


### `super` Calls


```
def visit_super_expr(self, expr):
    distance = self.locals[expr]
    superclass = self.environment.get_at(distance, "super")
    instance = self.environment.get_at(distance - 1, "this")
    method = superclass.find_method(expr.method.lexeme)
    if method is None:
        raise RuntimeError(f"Undefined property '{expr.method.lexeme}'.")
    return method.bind(instance)
```


`super.method()` looks up `method` on the superclass, then binds it to `this`. The resolver determined the distance to `super` (it's at the wrapper env we created in `visit_class_stmt`) and the distance to `this` (one inner).


## 6.5 Running the Reference Programs


Let's run our canonical examples.


**Hello world:**


```
print "Hello, world!";
```


Output: `Hello, world!`. The interpreter reads, parses, resolves, executes. The `Print` visitor evaluates the string literal and calls Python's `print`.


**Fibonacci:**


```
fun fib(n) {
  if (n &#x3C;= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

print fib(20);
```


Output: `6765`. (`fib(20) = 6765`.) The recursive call is straightforward: `LoxFunction.call` creates a new environment, evaluates the body, catches the `Return`. For `fib(20)` this happens ~22,000 times (the call count of unmemoized Fibonacci grows exponentially). Our tree-walker handles it; it's slow but correct. `fib(30)` takes noticeable time; `fib(35)` is genuinely slow. This is the performance ceiling of tree-walking.


**Counter (closure test):**


```
fun makeCounter() {
  var count = 0;
  fun increment() {
    count = count + 1;
    return count;
  }
  return increment;
}

var c = makeCounter();
print c();  // 1
print c();  // 2
print c();  // 3
```


Output as expected. The closure captures `count`; mutations persist across calls; each `makeCounter` call gives an independent counter.


**Class with inheritance:**


```
class Animal {
  init(name) {
    this.name = name;
  }

  speak() {
    print this.name + " makes a sound.";
  }
}

class Dog &#x3C; Animal {
  speak() {
    print this.name + " barks.";
  }

  describe() {
    super.speak();
    this.speak();
  }
}

var d = Dog("Rex");
d.describe();
// Rex makes a sound.
// Rex barks.
```


The `super.speak()` resolves to `Animal.speak`, bound to the `Dog` instance via `bind(instance)`. The `this.speak()` resolves via the class's method table, dispatching to `Dog.speak` (subclass overrides). The output correctly shows both messages.


**Mini game loop (Hiroto's pseudocode, shipping *Velocity Cascade*, where 50 NPCs evaluate behavior trees per frame on a Switch 2):**


```
class NPC {
  init(name) {
    this.name = name;
    this.state = "idle";
  }

  tick() {
    if (this.state == "idle") {
      this.state = "wandering";
      print this.name + " starts wandering.";
    } else if (this.state == "wandering") {
      this.state = "idle";
      print this.name + " rests.";
    }
  }
}

var alice = NPC("Alice");
var bob = NPC("Bob");

for (var t = 0; t &#x3C; 4; t = t + 1) {
  alice.tick();
  bob.tick();
}
```


Output:


```
Alice starts wandering.
Bob starts wandering.
Alice rests.
Bob rests.
Alice starts wandering.
Bob starts wandering.
Alice rests.
Bob rests.
```


This is the shape of a real game loop, dramatically simplified. The class system, method dispatch, mutable state via `this.x = ...`, and the `for` loop all interoperate. Hiroto can write game scripts in something like Lox-like and have them run correctly.


## 6.6 What Tree-Walking Costs


Our interpreter works. It is also slow. Let's measure roughly how slow, and why.


**`fib(30)` in Lox-like (Python-hosted tree-walker)**: a few seconds.
**`fib(30)` in CPython**: ~100 ms.
**`fib(30)` in Python with `@lru_cache`**: ~microseconds.
**`fib(30)` in a C version**: ~5 ms.
**`fib(30)` in V8 (JavaScript with optimizing JIT)**: ~2 ms.


We are 50-1000× slower than industrial dynamic-language runtimes, and 1000-10000× slower than optimized native code. Why?


**Per-node dispatch overhead.** Every AST node evaluation goes through Python's `getattr` to find the right `visit_*` method, then a Python method call, then some Python work, then another evaluation of sub-expressions, recursive. Each step has overhead an optimizing compiler would erase.


**Environment chain walking.** Every variable lookup walks the parent chain (when the resolver didn't help) or walks N parents (when it did). Hash-map operations and pointer-chasing add up.


**Boxing.** Every Lox-like value is a Python object: a `float` for numbers, a `str` for strings, a `LoxFunction` or `LoxInstance` for richer values. Adding two numbers in Lox-like is: extract Python floats, add them, box the result. In native code, it's one instruction. We pay ~100× for the boxing-and-unboxing.


**No specialization.** A function called many times with always-numeric arguments could, in principle, be compiled to use unboxed numeric operations. Our interpreter does the same generic work every time.


**No instruction-level parallelism.** Tree-walking dispatches on different node types in unpredictable patterns; the CPU's branch predictor can't learn the traversal pattern. A bytecode VM, by contrast, runs a tight loop over an array of opcodes; the predictor learns the dispatch pattern.


These are the costs that motivate the bytecode VM of Ch 15. A bytecode VM removes the tree traversal overhead (replace with linear opcode dispatch), packs values more tightly (often using NaN-boxing or tag bits to avoid heap allocations for small values), and gives the JIT engine (Ch 17) a stable representation to optimize.


The tree-walker's redeeming virtue: it's simple, debuggable, and right. For prototyping a language design, tree-walking is the right choice. For learning what an interpreter is, tree-walking is the only choice: you see every step. For shipping a production language, tree-walking is rarely enough; you graduate to bytecode (Ruby's transition from MRI's tree-walker to YARV's bytecode VM in 2007 is the classic case).


## 6.7 The Tree-Walker-to-Bytecode Transition


A point worth dwelling on: the tree-walker to bytecode-VM transition is *the* well-trodden path in dynamic-language implementation. Many languages have walked it:


- **Ruby**: MRI was a tree-walker through Ruby 1.8 (2003 era). Ruby 1.9 (2007) introduced YARV, a bytecode VM. The performance gain was substantial; most Ruby programs got 2-5× faster.
- **Lua**: Lua started as a tree-walker around 1993, became a register-based bytecode VM by Lua 5.0 (2003). LuaJIT (Mike Pall) adds tracing JIT on top of that, getting near-C performance.
- **JavaScript**: early SpiderMonkey was tree-walking; modern V8 / SpiderMonkey / JavaScriptCore are bytecode + multi-tier JIT. The transition happened gradually through the 2000s and 2010s.
- **Python**: CPython has been a bytecode VM since Python 1.x (early 1990s). The bytecode is generated at compile time and walked at runtime. PyPy and Python 3.13's tier-up JIT add JIT on top.
- **CRuby (YARV)**: as mentioned, the 2007 jump from tree-walking to bytecode.
- **Erlang**: was an interpreter (JAM bytecode) from the beginning, with BEAM as the modern VM.


Common pattern: the *first* working interpreter is a tree-walker (it's the easiest thing to write); when the language stabilizes, the team rewrites the runtime as a bytecode VM to get 5-10× speedup; when performance demands more, they add JIT compilation. We will trace this exact path: Ch 13-15 build the bytecode VM; Ch 17 covers JIT.


For Lox-like, our tree-walker is the end of Part III's arc. We use it as our complete language semantics: anything we want to test about the language's behavior, we can run on this interpreter. The bytecode VM is for performance, not correctness.


## 6.8 Native Functions and the FFI Surface


Lox-like has a small handful of built-in functions exposed as native callables. Our setup defines `clock` (current time) and `print`. A real language would expose more: file I/O, math functions, string operations, etc.


The pattern for native functions:


```
class NativeFunction(LoxCallable):
    def __init__(self, arity_, fn):
        self._arity = arity_
        self.fn = fn

    def arity(self):
        return self._arity

    def call(self, interpreter, arguments):
        return self.fn(arguments)

    def __repr__(self):
        return "&#x3C;native fn>"
```


To add `sqrt`:


```
self.globals.define(
    "sqrt",
    NativeFunction(1, lambda args: math.sqrt(args[0])),
)
```


Now Lox-like scripts can call `sqrt(16)`. This is the simplest possible FFI: each native function is a host-language function wrapped in a `NativeFunction` adapter.


Production languages have much richer FFIs:


- **Python**: `ctypes` for calling raw C; the CPython C API for writing C extensions; CFFI for higher-level C interop.
- **JavaScript**: WebAssembly is the modern way to call other-language code from JS; Node's N-API for native modules.
- **Ruby**: C extensions via `mkmf`; FFI gem for non-C bindings.
- **Lua**: a famously clean C API (`lua_pushvalue`, `lua_call`); the standard way to embed Lua is to plumb it into C/C++.
- **Rust**: `extern "C"` for declaring C functions; `#[no_mangle]` for exposing Rust functions to C.


We won't extend Lox-like's FFI further. The two native functions we have are enough to write small game-scripting demos. If Hiroto wanted to ship a real game scripting language, he'd add ~30 native functions for engine integration (sprite manipulation, sound playback, input handling, save/load), and that would be most of the work to make Lox-like usable as a game scripting layer.


## 6.9 Polishing: A Few Static Checks the Resolver Can Add


Our resolver currently records distances. With a few lines more, it can catch some bugs at "compile time" rather than runtime:


**Detecting `return` outside a function**:


```
class FunctionType:
    NONE = 0
    FUNCTION = 1
    METHOD = 2
    INITIALIZER = 3

class Resolver:
    def __init__(self, interpreter):
        # ...
        self.current_function = FunctionType.NONE

    def visit_return_stmt(self, stmt):
        if self.current_function == FunctionType.NONE:
            error(stmt.keyword, "Can't return from top-level code.")
        # ...

    def visit_function_stmt(self, stmt):
        enclosing = self.current_function
        self.current_function = FunctionType.FUNCTION
        # ... resolve params, body
        self.current_function = enclosing
```


This catches `return 5;` at the top level of a file, where there's no function to return from.


**Detecting `this` outside a class**:


```
class ClassType:
    NONE = 0
    CLASS = 1

class Resolver:
    def __init__(self, interpreter):
        # ...
        self.current_class = ClassType.NONE

    def visit_this_expr(self, expr):
        if self.current_class == ClassType.NONE:
            error(expr.keyword, "Can't use 'this' outside of a class.")
        # ...
```


**Detecting `super` outside a subclass**:


```
class ClassType:
    NONE = 0
    CLASS = 1
    SUBCLASS = 2

class Resolver:
    def visit_super_expr(self, expr):
        if self.current_class == ClassType.NONE:
            error(expr.keyword, "Can't use 'super' outside of a class.")
        elif self.current_class != ClassType.SUBCLASS:
            error(expr.keyword, "Can't use 'super' in a class with no superclass.")
        # ...
```


These checks are about ten lines each. They catch a class of bugs that would otherwise be runtime errors, giving users better diagnostics. This is the start of the "static analysis pays for itself" pattern that becomes overwhelming in type-checked languages (Part IV).


## 6.10 Cross-Language Sidebar: How Major Tree-Walkers (When They Existed) Were Structured


A historical snapshot of tree-walking interpreters in well-known languages, before they each transitioned to bytecode:


| Language | Era | Tree-walker design |
|---|---|---|
| MRI Ruby 1.8 (~2003) | through 2007 | Recursive AST walker in C; environment chain via scope objects |
| Early SpiderMonkey JavaScript | ~1996 | AST walker in C; later evolved to bytecode interpreter |
| Lua 1.x (1993-1997) | until Lua 4.0 | AST walker in ANSI C; environment chain |
| Perl 5 | from 1994 onwards | Mostly tree-walker via "op tree"; still partially tree-walks today |
| Bash / sh | always | Tree walker; performance not a primary concern |


Each was simple, each was slow, each was eventually replaced by bytecode. The exception is Perl: Perl's "op tree" is half tree, half graph, and Perl never fully transitioned to bytecode (Raku/Perl 6 has a different design with the MoarVM bytecode). Perl's performance has suffered for it.


The lesson: tree-walking is the *correct* implementation for the early life of a language. As the language matures and users push performance, bytecode is the natural next step. We will take that next step in Ch 15.


## 6.11 Thread A Status (Lox-like Build Status)


**Built**: a complete tree-walking interpreter for Lox-like, including dynamic typing, lexical scope, first-class functions with closures, classes with single inheritance and `super`, control flow (`if`, `while`, `for`-as-sugar), expression evaluation with short-circuiting logical operators, native function plumbing, and resolver-based static checks for `return`/`this`/`super` misuse.


**Next**: Part IV begins (Ch 7-11). We leave dynamic typing and explore static type systems. The Lox-like build pauses until Ch 13, where we begin the bytecode-VM track that will culminate in Ch 15.


## 6.12 Exercises


### Concept Check


**Q1.** The chapter says that `for` loops in Lox-like are parsed as `while` loops wrapped in blocks. What does this trick gain? What does it lose?


Hint
The interpreter's `visit_*` methods are simpler. But are there semantic differences between desugaring `for` and treating it as a primitive?


**Answer:**


**Gains**:


- **Smaller interpreter.** No `visit_for_stmt` method needed; desugars to `while` + block + decl + assignment at parse time.
- **Less code to maintain.** Bugs in `for` execution are bugs in `while` execution.
- **Easier optimization.** Bytecode generation emits the same opcodes for `for` and `while`.


**Losses**:


- **Error messages.** Errors may name the desugared `while` instead of the source `for`. Production parsers track source positions carefully to recover.
- **Debugger UX.** Stepping shows `while` after desugaring; mapping back to source adds complexity.
- **AST inspectability.** Tools see `while`, not `for`. Production compilers keep an "as-written" form for this.
- **Subtle semantic bugs.** `continue` in a true `for` jumps to the increment, then retests. A naive desugar would skip the increment. Lox-like sidesteps this by lacking `continue`/`break`.


Desugaring works when the equivalence is exact; it's a trap when there are exceptions. Many real compiler bugs come from desugarings that missed an edge case (continue, labels, exception propagation). The trick scales poorly to richer languages.


---


**Q2.** Explain why our `Return` is implemented as an exception. What would be hard or impossible to do without using exceptions (or some equivalent non-local exit)?


Hint
The tree-walker's control flow is the call stack of the *host language*. How does `return` interact with this?


**Answer:**


The tree-walker's natural control flow is the recursive call stack of the host language. `visit_call_expr` calls `LoxFunction.call` → `execute_block` → `execute` per statement → recurses through nested constructs. Control returns naturally when the host stack unwinds.


A `return` statement must abort all those nested host calls and pop straight back to `LoxFunction.call`, then yield a value.


Without exceptions, this would require explicit return-value plumbing through every level: each `execute` returns a "did this return early" signal; every loop, block, and conditional checks and propagates. Very verbose, and slows down every statement with a propagation check.


The exception trick uses Python's non-local exit: `LoxFunction.call` installs `try/except Return`; the `Return` exception unwinds directly. Cost: exception handling is slow in CPython/JVM, but `return` is rare so per-use cost is acceptable.


Alternatives: CPS interpreter (every operation takes a continuation; cleaner but harder to read); trampolined evaluation (similar cost); bytecode VM (Ch 15: `return` is just an opcode that pops the call frame).


C uses `setjmp`/`longjmp` for the same purpose; MRI Ruby's tree-walker implemented `return` this way. For tree-walkers, exceptions map directly onto the host's call stack.


---


**Q3.** Compare Lox-like's class model with one other language's (Python, Java, Ruby, JavaScript prototype, Rust trait, your choice). Identify two things the other language has that Lox-like doesn't, and one thing Lox-like has (or chose) that the other language doesn't.


Hint
Pick a language you know. Look up the specific OO mechanism. Compare to what we built in §6.4.


**Answer:** (Sample answer for **Python**.)


**Python has that Lox-like doesn't:**


1. **Multiple inheritance with C3 linearization MRO.** `class C(Base, Mixin1, Mixin2)` uses C3 to compute a deterministic method resolution order. Lox-like has single inheritance only. Java avoided MI (interfaces only); C++ has it with virtual inheritance for the diamond problem; Ruby uses mixins.


2. **Properties via descriptors.** Python's `@property`, `__getattr__`, `__setattr__`, `__getattribute__` turn attribute access into method calls. Lox-like's `obj.x` is just a field lookup with no interception. Descriptors enable ORMs, validation, lazy loading.


**Lox-like has that Python doesn't:**


- **Strict arity.** `Greeter("World")` requires exactly the `init` arity; Python is more lenient with `*args`/`**kwargs`. This is teaching simplicity, not worldview superiority.


Lox-like's class model is the minimum needed to teach OO (single inheritance, methods, `this`, `super`). Python's is 30 years of real-world demands. Once you understand Lox-like's classes, you can read Python/Ruby/JS classes and identify the same machinery plus extensions.


---


**Q4.** Our tree-walker handles `fib(30)` in a few seconds. CPython's bytecode VM handles it in ~100 ms, about 50× faster. The chapter lists several reasons (dispatch overhead, environment walking, boxing, no specialization). Pick the *biggest* of these and explain why a bytecode VM addresses it.


Hint
Tree-walking dispatch (Python's getattr per AST node) is probably the worst offender. Bytecode VMs have a different dispatch structure.


**Answer:**


**The biggest cost is tree-walking dispatch overhead, by far.**


Every AST node evaluation goes through `execute(stmt)` or `evaluate(expr)`: compute `type(node).__name__`, build a method name, call `getattr(self, method_name)`, then call. Each step is many Python bytecode instructions. The dispatched method recurses, paying this cost per node.


For `fib(30)` (~2.7 million calls, each evaluating several nodes), node visits number in the millions, each costing many Python operations of dispatch overhead.


**A bytecode VM addresses this** by replacing tree traversal with a tight loop:


```
def run(self):
    while True:
        opcode = self.code[self.pc]
        self.pc += 1
        if opcode == OP_CONSTANT:
            self.push(self.code[self.pc])
            self.pc += 1
        elif opcode == OP_ADD:
            b = self.pop()
            a = self.pop()
            self.push(a + b)
        elif opcode == OP_RETURN:
            # ...
        # ... and so on
```


Each iteration reads one opcode, switches to its handler, executes, continues. Advantages:


- **No getattr or method-name strings**. Direct switch (or computed goto in C).
- **CPU branch prediction works**. The opcode stream has locality.
- **Inline handlers** keep state in CPU registers between operations.
- **Specialization**: a JIT can rewrite `OP_ADD` to `OP_ADD_INT` when types are known.


Tree-walking to bytecode is typically 5-20× speedup without JIT; JIT adds another 5-50×. Our 50× gap to CPython is consistent.


Tree-walking is only useful for teaching, prototyping, and one-shot tools. Ruby's MRI-to-YARV transition in 2007 was driven by exactly this analysis: a 2-5× speedup justified the rewrite.


---


### Application Problems


**Q1.** Run through this program in our interpreter mentally; trace each step and predict the output:


```
fun fact(n) {
  if (n &#x3C;= 1) return 1;
  return n * fact(n - 1);
}

var x = fact(5);
print x;
print fact(3) + fact(4);
```


Hint
Just compute `5!`, `3!`, `4!`. Make sure the recursion terminates correctly.


**Answer:**


Trace:


- `fact` is defined as a function (closure on globals).
- `var x = fact(5);` evaluates `fact(5)`:

`n = 5`. `5 &#x3C;= 1` is false. Compute `5 * fact(4)`.
- `fact(4)`: `4 &#x3C;= 1` false. `4 * fact(3)`.
- `fact(3)`: `3 &#x3C;= 1` false. `3 * fact(2)`.
- `fact(2)`: `2 &#x3C;= 1` false. `2 * fact(1)`.
- `fact(1)`: `1 &#x3C;= 1` true. Return `1`.
- Unwinding: `2 * 1 = 2`. `3 * 2 = 6`. `4 * 6 = 24`. `5 * 24 = 120`.
- `x` is assigned `120`.


`print x;` prints `120`.
`fact(3) + fact(4)`:
- `fact(3) = 6`.
- `fact(4) = 24`.
- Sum: `30`.


`print fact(3) + fact(4);` prints `30`.

Total output:


```
120
30
```


A subtle detail: Lox-like represents numbers as floats. `fact(5)` produces `120.0` internally, but our `stringify` function (mentioned in passing, would be in the `print` implementation) typically strips trailing `.0` for whole numbers, so the printed form is `120` not `120.0`. The same for `30`.


This is the kind of trace exercise that builds interpreter intuition. Doing this on paper before letting the interpreter run forces you to think about argument passing, return value propagation, and the call-stack structure. After a few of these, the interpreter's behavior becomes second nature.


---


**Q2.** Add a `**` (exponentiation) operator to Lox-like. Walk through the changes needed: lexer, grammar, parser, interpreter. What precedence and associativity should `**` have?


Hint
Look at how mathematicians write `a^b^c`: it's typically `a^(b^c)` (right-associative, very high precedence).


**Answer:**


**Lexer**: add a `STAR_STAR` token. In the lexer's `scan_token`, when we see `*`, instead of unconditionally emitting `STAR`, check for a second `*`:


```
elif c == '*':
    if self.match('*'):
        self.add_token(TokenType.STAR_STAR)
    else:
        self.add_token(TokenType.STAR)
```


(Note: this depends on maximal munch; `**` is one token, not two `*`s.)


**Grammar**: add `**` at the right precedence. By mathematical convention, exponentiation is right-associative (`2^3^2 = 2^(3^2) = 2^9 = 512`, not `(2^3)^2 = 64`), and has higher precedence than multiplication. We add it between `unary` and `call`:


```
factor → exponent ( ( "/" | "*" ) exponent )* ;
exponent → unary ( "**" unary )* ;  // BUT we want right-associative
```


For right-associativity in a recursive-descent parser, we recurse on the same precedence level:


```
exponent → unary ( "**" exponent )? ;  // right-associative version
```


In Pratt-parser terms: assign `**` a higher precedence than `*` and `/`, and parse the right side at the *same* precedence (`prec` not `prec + 1`):


```
PRECEDENCE = {
    ...
    TokenType.STAR_STAR: 8,  # higher than * and /
    ...
}

# In infix_parse:
if op.type == TokenType.STAR_STAR:
    right = self.parse_expression(prec)  # same precedence → right-associative
    return Binary(left, op, right)
```


**Interpreter**: in `visit_binary_expr`, add a case:


```
if op == TokenType.STAR_STAR:
    check_number_operands(expr.operator, left, right)
    return float(left) ** float(right)
```


Use Python's `**` operator, which is `math.pow` equivalent.


**Test**:


```
print 2 ** 3 ** 2;  // expect 512 (right-associative)
print (2 ** 3) ** 2;  // expect 64
print 5 * 2 ** 3;  // expect 40 (** binds tighter than *)
```


All three should produce the right results.


This kind of small extension is a good way to test understanding of the interpreter pipeline. Adding a new operator touches every stage (lexer, parser precedence table, evaluator), and the test cases verify each stage worked.


---


**Q3.** *(Protagonist link.)* Hiroto Suzuki notices that artists are writing a lot of code like:


```
on_event("enemy_killed", function(e) {
  player.score = player.score + 10;
  if (player.score > high_score) {
    high_score = player.score;
  }
});
```


The artists want to know: when this callback runs, what does `player` refer to? What about `high_score`? Walk through the closure mechanics that make this work, and identify one place an artist might accidentally introduce a bug.


Hint
This is closure capture again. The callback is a closure over the surrounding scope. What's in the surrounding scope when the callback runs?


**Answer:**


**What the closure captures:**


The callback (the `function(e) {...}`) captures the environment that existed when it was *defined*, specifically when `on_event("enemy_killed", ...)` was called. That environment is the top-level script scope (assuming the `on_event` call is at the top of the script), so it contains:


- `player` (the global player object, if defined globally).
- `high_score` (the global high-score variable, if defined globally).
- `on_event` itself (the native function).
- Any other globally defined names.


When the engine later triggers the event (e.g., enemy_killed when the player kills an enemy), the engine calls the callback. Inside the callback:


- `e` is the parameter passed by the engine (the event object).
- `player` looks up the global; works.
- `player.score` is a field access on the `player` instance; reads the field.
- `player.score = player.score + 10` writes the new value into the `player` instance's field. Because `player` is captured by reference (Lox-like always captures by reference), the mutation is visible *everywhere* `player` is reachable — other callbacks, the engine, the next iteration of this callback.
- `high_score` similarly is a captured global; reading and writing it works.


**Where the artist might accidentally introduce a bug:**


Several possibilities:


1. **Capturing the wrong `player`.** Suppose later in the script the artist writes `var player = make_npc("BoxBoss");` (shadowing the global `player` with a new local). The callback registered earlier captured the *global* `player`; the local `player` is irrelevant to the callback. The artist sees their NPC reference and assumes the callback uses it; the callback uses the global. The bug: silent, hard to find, surfaces as "my callback isn't updating my NPC".


2. **Re-registering the callback in a loop.** Suppose the artist writes:


```
for (var i = 0; i &#x3C; 5; i = i + 1) {
  on_event("enemy_killed", function(e) {
    print "Player " + i + " gets credit.";
  });
}
```


In Lox-like (which captures by reference and has shared loop-variable semantics), all five callbacks share the same `i`. By the time the first event fires, `i` is `5` (loop finished). All callbacks print `"Player 5 gets credit."` This is exactly Thread C Lie #5 / Go's pre-1.22 trap.


3. **Captured variable that goes out of scope.** Suppose the artist defines a local variable in a function and registers a callback that uses it:


```
fun startLevel() {
  var stage = "intro";
  on_event("enemy_killed", function(e) {
    print "Killed during " + stage;
  });
}
startLevel();
// ... later, when the event fires, what happens?
```


`stage` is captured by the closure; the closure keeps it alive. When the event fires, the callback still prints "intro". This is *correct* but may surprise an artist who thinks "stage" was a "throwaway local variable" and is now wondering why their event keeps referencing it.


4. **Modifying the captured variable inadvertently.** Suppose the artist has two different callbacks both capturing `high_score`, and one of them does `high_score = 0` to reset. The other callback sees the reset. If the artist didn't expect the callbacks to share state, this is a bug.


The general advice Hiroto should give artists: callbacks register at a moment in time; they capture the *current* state of the surrounding scope; they keep that state alive; mutations are visible. For most game-scripting use cases this is the right behavior, but it can surprise, especially in the loop case. Hiroto should:


- Document this clearly in the artist-facing manual ("callbacks remember their scope; loop variables are shared; capture explicitly if needed").
- Provide an example of the correct loop-callback pattern (e.g., wrap the callback construction in a function call that takes the value as a parameter, like the Python "factory function" trick).
- Maybe consider language-level features to make this safer (Rust-style `move`, JavaScript-style per-iteration `let`, etc.), though these add complexity that artists may not understand.


Hiroto's bigger meta-decision: how much should artists understand about closures? The answer is "as little as possible while not getting hurt". Languages aimed at non-programmers often hide closures behind UI mechanisms (Scratch's visual blocks don't have explicit closures; events have explicit parameters). For text-based scripting, Hiroto probably can't hide closures entirely, but he can choose language features that minimize the foot-guns (per-iteration loop scoping; helpful error messages; lints that catch the common bugs).


---


**Q4.** Extend the interpreter to support a `break` statement inside `while` loops. Walk through every place you'd need to modify: lexer, parser, AST, resolver, interpreter. What's the trickiest part?


Hint
`break` exits the innermost enclosing loop. How does it interact with our recursive interpreter? Hint: like `return`, it needs non-local exit.


**Answer:**


**Lexer**: add a `BREAK` keyword. Update `KEYWORDS`:


```
KEYWORDS["break"] = TokenType.BREAK
```


**Grammar**: add `breakStmt → "break" ";"` to the grammar. Update the `statement` alternative to include `breakStmt`.


**AST**: add a `BreakStmt` node carrying just the keyword token (for error reporting).


**Parser**: in `statement()`, add a case for `BREAK`:


```
if self.match(TokenType.BREAK):
    keyword = self.previous()
    self.consume(TokenType.SEMICOLON, "Expected ';' after 'break'.")
    return Break(keyword)
```


**Resolver**: add a check that `break` only appears inside a loop. Track loop nesting:


```
class Resolver:
    def __init__(self, interpreter):
        # ...
        self.loop_depth = 0

    def visit_while_stmt(self, stmt):
        enclosing = self.loop_depth
        self.loop_depth += 1
        self.resolve(stmt.condition)
        self.resolve(stmt.body)
        self.loop_depth = enclosing

    def visit_break_stmt(self, stmt):
        if self.loop_depth == 0:
            error(stmt.keyword, "Can't use 'break' outside of a loop.")
```


Note: this counter approach correctly handles `break` inside nested loops (the inner break breaks out of the inner loop).


**Interpreter**: implement non-local exit. Define a `BreakException` similar to `Return`:


```
class BreakException(Exception):
    pass

def visit_break_stmt(self, stmt):
    raise BreakException()

def visit_while_stmt(self, stmt):
    try:
        while is_truthy(self.evaluate(stmt.condition)):
            self.execute(stmt.body)
    except BreakException:
        pass
```


The `while` loop catches the exception. If `break` is raised inside the body (possibly nested in `if`, blocks, etc.), the exception propagates up the host's call stack until it reaches this `try`, then exits.


**Trickiest part**: ensuring `break` exits the *innermost* loop, not all enclosing loops. This is handled automatically by our `try/except BreakException` placement: each `visit_while_stmt` installs its own handler; the innermost handler catches the break first. Nested loops:


```
while (a) {
  while (b) {
    if (cond) break;  // exits the inner while only
    do_work();
  }
  do_more_work();  // still runs after inner break
}
```


The inner `while`'s `try/except` catches the break; the outer `while`'s loop continues normally. This is correct behavior, and it's correct *because* of how exception propagation works in the host language.


A subtle related question: should `break` also work inside `for`? Since `for` is desugared to `while + block`, the answer is yes automatically — the desugared `while` installs the handler. Good.


Another subtle question: should `break` propagate through function calls? Specifically, if a function called from inside a loop does a `break`, should it break the loop in the caller? Almost certainly no — `break` should be limited to the lexically enclosing loop in the same function. To enforce this, the resolver's `loop_depth` should reset to 0 when entering a function (so a function defined inside a loop, called from inside the loop, can't `break` the outer loop). This requires saving and restoring `loop_depth` in `visit_function_stmt` similarly to `current_function`. The interpreter's exception-based implementation also needs `LoxFunction.call` to catch any `BreakException` that leaks out, or it could propagate through the function call (which would be wrong). Probably easier to do both: resolver static check + runtime safety net.


The exercise illustrates that adding control-flow statements is not entirely trivial; you have to think about static checks (does it appear in valid contexts?), the non-local exit mechanism (exceptions or equivalent), and the propagation boundaries (does it propagate across function calls?). For a small addition like `break`, the effort is modest but real. For more complex statements (Python's `yield`, JavaScript's `async/await`), the additions cascade through the entire interpreter design, which is why those features take years to add to a language.


---


### Think Deeper


**Q1.** The chapter mentions that tree-walking is "the right choice" for prototyping, learning, and one-shot tools. But many language implementations have *stayed* with tree-walking far longer than performance would suggest is wise — Perl 5 still tree-walks (mostly); bash hasn't switched to bytecode in 30+ years; some Scheme implementations still tree-walk. Why? What advantages does tree-walking have that bytecode loses?


**Discussion:** Tree-walking has several advantages that bytecode VMs don't always match, and the languages that stay with tree-walking value these advantages over raw speed.


**Advantages of tree-walking**:


1. **Debugging and introspection ease.** Tree-walking interpreters can inspect the AST at any point. A debugger can show the current expression being evaluated as an AST node, walk back through caller expressions, modify expressions in place. Bytecode loses the original AST structure; debugging bytecode is debugging an opaque instruction stream. Bash, Perl, and Scheme all benefit from "the AST is the program" introspectability.


2. **Macros and metaprogramming.** Lisp/Scheme dialects rely on programs manipulating ASTs. A tree-walking interpreter can evaluate macros at "compile" time by transforming the AST and re-walking. Bytecode VMs can do this too but the round-trip (AST → bytecode → execute) is more complex; staying with tree-walking keeps the metaprogramming story simple.


3. **Implementation simplicity.** A tree-walker is much smaller than a bytecode VM. Bash's interpreter is small enough that shell forks (which fork the interpreter) are tolerable. A bytecode VM with the same surface area would be 5-10× larger.


4. **Embeddability with low startup cost.** A tree-walker can start running immediately after parsing. A bytecode VM has to compile the AST to bytecode (an extra pass) before running. For short scripts (the typical bash invocation, or a small Perl one-liner), the parse-to-result latency matters more than steady-state throughput.


5. **Source-level error reporting.** A tree-walker has the AST in hand at every step, so it can report errors with source positions, surrounding code, and accurate stack traces. A bytecode VM has to maintain side tables mapping bytecode offsets back to source positions; the mapping can be imperfect after optimization.


**When tree-walking stays the right choice**:


- The language's typical program is *short* and *one-shot* (bash scripts, awk programs, simple Perl one-liners). Parsing-and-running is the workload; steady-state throughput doesn't matter.
- The language has *heavy metaprogramming* (Scheme, Lisp). The cost of bytecode round-tripping per macro expansion outweighs the runtime speedup.
- The language is *deeply embeddable* (TCL, embedded in many C programs). A small, predictable footprint is critical.
- The language has *introspectability* as a design goal (Smalltalk, Common Lisp). Bytecode loses the program's structure; tree-walking preserves it.


**When tree-walking stops being the right choice**:


- The language has *long-running programs* (web servers, scientific computing, game engines). Steady-state throughput matters.
- Performance-sensitive workloads exist (numeric computation, hot loops). Bytecode (and JIT on top) pays off enormously.
- The language community values speed (Ruby's transition to YARV in 2007 was driven by community pressure to be "fast enough").


**Bash specifically**: bash hasn't switched to bytecode partly because nobody cares about bash performance: bash scripts are short, do little CPU work themselves (delegating to external commands), and the parse-and-run pattern matches bash's typical workload. The 1990 design has aged surprisingly well.


**Perl 5 specifically**: Perl's "op tree" is a hybrid: tree-shaped and walked by an interpreter, but with pre-computed dispatch links that make it faster than naive tree-walking. Larry Wall's design balanced flexibility (introspection, metaprogramming) against speed. Perl 6 (now Raku) bet on a bytecode VM (MoarVM) and ended up a separate language; Perl 5 stayed with the op-tree design and is still actively developed.


**Scheme specifically**: many Scheme implementations are tree-walkers because Scheme's worldview is "programs as data; macros expand at every level". Tree-walking keeps the data-and-program distinction collapsed; bytecode imposes a separation. Some Schemes (Racket, Chez Scheme) are highly optimized with sophisticated bytecode and JIT; others (Chicken Scheme) are tree-walking-flavored with C compilation. Different sub-communities value different things.


The deeper lesson for language designers: implementation choice follows worldview. A language whose users want introspection, metaprogramming, and quick startup will stay with tree-walking or go to a JIT-friendly bytecode with introspection support. A language whose users want raw speed will move to bytecode + JIT, paying for the introspection loss. Both are valid choices, and the implementation strategy should match the design intent.


For our purposes: Lox-like will get a bytecode VM in Ch 15 because we're studying *what bytecode VMs are*, not because Lox-like's hypothetical users demand speed. A real Lox-like-shaped scripting language for a game engine might well stay with a tree-walker if Hiroto's profile shows the engine spends 99% of time in C++ and only 1% in scripts.


---


**Q2.** Our interpreter is one large class with many `visit_*` methods. This is the "interpreter as object" design, common in tree-walkers. But this is also exactly the *visitor pattern* — we're a visitor that walks the AST. Is the visitor pattern necessary, or could we structure the interpreter differently? Sketch one alternative and discuss the trade-offs.


**Discussion:** The "interpreter is a visitor" pattern is one way to structure an interpreter; there are at least three alternatives, each with different trade-offs.


**Alternative 1: Methods on AST nodes.**


Move the evaluation logic onto the AST nodes themselves:


```
class Literal(Expr):
    def evaluate(self, interpreter):
        return self.value

class Binary(Expr):
    def evaluate(self, interpreter):
        left = self.left.evaluate(interpreter)
        right = self.right.evaluate(interpreter)
        # ... apply operator
```


Trade-offs: this is more object-oriented in spirit (each node knows how to evaluate itself). The interpreter becomes simpler (it just calls `node.evaluate(self)`). But every traversal becomes another set of methods on every node (`type_check`, `pretty_print`, `optimize`), and the visitor pattern's advantage on the "many operations" axis is lost. Adding a new operation now requires touching every node class. For a tree with many nodes and few operations, this is fine; for our interpreter (many operations: evaluation, resolution, possibly future type-checking and optimization), the visitor approach is cleaner.


**Alternative 2: Functional dispatch via sum types and pattern matching.**


In a language with algebraic data types (Rust, Haskell, OCaml, Scala), the interpreter is one function with a big pattern match:


```
fn evaluate(expr: &#x26;Expr, env: &#x26;Env) -> Value {
    match expr {
        Expr::Literal(v) => v.clone(),
        Expr::Binary { left, op, right } => {
            let l = evaluate(left, env);
            let r = evaluate(right, env);
            apply(op, l, r)
        }
        Expr::Variable(name) => env.lookup(name),
        // ... all variants
    }
}
```


Trade-offs: extremely compact; the compiler checks exhaustiveness. The interpreter is "structurally" the same as the visitor version but expressed in functional rather than OO terms. Adding a new operation is a new function; adding a new variant is a controlled compile-time breakage. For functional languages, this is the natural style and is generally preferred over visitors.


**Alternative 3: Direct interpretation via host-language closures.**


A more radical alternative: compile each AST node into a host-language closure that takes the environment and returns a value. Then "interpretation" is just calling the closure:


```
def compile(node):
    if isinstance(node, Literal):
        v = node.value
        return lambda env: v
    if isinstance(node, Binary):
        left_fn = compile(node.left)
        right_fn = compile(node.right)
        op_fn = pick_op(node.operator.type)
        return lambda env: op_fn(left_fn(env), right_fn(env))
    if isinstance(node, Variable):
        name = node.name.lexeme
        return lambda env: env.get(name)
    # ...
```


The "compilation" pre-builds the closure chain; "execution" is `compiled_program(env)`. This eliminates the per-node dispatch on every execution — the closures are pre-bound.


Trade-offs: this is faster than naive tree-walking because the dispatch happens at compile time, not at every node visit. The performance is somewhere between tree-walking and bytecode — and the Lua 5.1 interpreter actually used a variant of this approach for a while. The downside: harder to debug (you're stepping through a chain of closures), harder to introspect (the AST is "consumed" into closures), harder to do source-level error reporting (the closures lose the AST context). For an early-stage interpreter where simplicity matters, the visitor approach is clearer; for performance, bytecode is the answer.


**What about the actual visitor pattern (separate visitor classes)?**


In Java, you'd have an `AstVisitor` interface with `visit(Binary)`, `visit(Literal)`, etc., and the interpreter would be a `class Interpreter implements AstVisitor&#x3C;Value>`. This is more formal than what we did in Python (where we used `isinstance` dispatch). It's the same idea: dispatch on node type to per-type code. The choice between formal Visitor and `isinstance` dispatch is mostly a host-language affordance question (Python doesn't enforce interfaces; Java does).


**Conclusion**: there are several valid structures for an interpreter, and the choice depends on the host language's idioms and the interpreter's evolution needs. The visitor-shape (whether formal or `isinstance`-driven) is the most common because:


- It separates the AST data structure from the operations.
- It lets you add operations (visitors) without changing AST nodes.
- It maps directly to "what kind of node is this?" which is exactly what interpreters and analyzers need to know.


For Lox-like in Python, the `isinstance`-dispatch style is the right balance of clarity and brevity. For OCaml or Rust, the pattern-match version would be more idiomatic. The visitor pattern's actual ceremony (separate visitor classes) is mostly a Java/C++ accommodation for languages lacking pattern matching.


The pedagogical observation: the structure choice is much less important than the substance (what the interpreter actually does with each node). Pick whatever structure your host language makes natural, and focus your attention on the per-node logic and the environment management. That's where the language is.


## Chapter Summary


This chapter assembled our complete Lox-like tree-walking interpreter (Workflow #4). We walked through expression evaluation (literals, arithmetic, comparison, logical operators with short-circuiting, variable references using the resolver's distance annotations), statement execution (declarations, blocks, control flow, function definitions, returns via host-language exceptions for clean non-local exit), and added classes with single inheritance, methods, `this`, and `super`. We saw `for` loops desugared into `while` plus blocks at parse time, and we noted that the desugaring trick is convenient but has edge cases (`continue` propagation) that can bite richer languages.


We ran the canonical Lox-like programs end-to-end: hello world, the recursive `fib`, the closure-based counter, classes with inheritance, and a small game-loop demo. The interpreter works. It is also slow — roughly 50× slower than CPython on `fib`, 5000× slower than V8. We dissected why (per-node dispatch overhead, environment chain walking, value boxing, no specialization, no CPU branch-prediction help) and pointed at Ch 15's bytecode VM as the natural next step. We placed this transition in historical context: Ruby (MRI to YARV in 2007), Lua (early tree-walker to bytecode by Lua 5.0), JavaScript (SpiderMonkey's evolution), and Erlang have all followed this same path.


We covered native function plumbing (the minimal FFI surface that lets Lox-like talk to its host language), discussed resolver-based static checks (`return` outside a function, `this` outside a class, `super` outside a subclass — small additions that catch real bugs), and reflected on how the interpreter's structure (visitor-shaped dispatch via `isinstance`) maps onto alternatives like methods-on-nodes, pattern-matched functional dispatch, and pre-compiled closure chains.


Part III of the book ends here. We have built a complete, working dynamic language: lexer, parser, AST, resolver, interpreter, classes, closures. The next stage of the book leaves dynamic typing entirely. Part IV (Ch 7-11) excavates type systems — what they offer, what they cost, how Hindley-Milner inference works, what's at the 2026 frontier with effect handlers. Lox-like pauses. We will pick it back up in Ch 13 to begin the bytecode-VM track. For now, take a moment to appreciate the working interpreter you've helped think through, and prepare to think differently about what programming languages can be when they enforce more than dynamic typing allows.

© Socratopia — socratopia.app← PreviousFunctions, Closures, and First-Class ThingsNext →Static vs Dynamic Typing: The Honest Debate•*Part III closes here and Lox-like pauses until Ch 13's bytecode track. Next we leave dynamic typing entirely and step into Part IV's type systems — TypeScript's fourteen-year experiment is waiting for us in Chapter 7.

Download FreeSocratopia · No reading required · No language barrier