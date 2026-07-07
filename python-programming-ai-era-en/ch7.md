# Chapter 6: Control Flow, Functions, and Functional Python


Every program is a story about what happens *when*. The conditionals, loops, and function calls are the connective tissue, the verbs and adverbs of programming, and Python has a particular accent in how it expresses them. This chapter teaches you the accent: the small Python-specific moves that distinguish working code from code that looks like a literal translation of Java or JavaScript.


We will cover the conditionals and loops you already know, but with attention to the under-used parts (the `else` clause on loops, the walrus operator). We will spend time on the `match` statement, the modern feature that most generators of Python tutorials under-use. We will pull apart function parameter conventions, including positional-only and keyword-only parameters, which are increasingly common in modern Python and are slightly arcane the first time you see them. We will visit the mutable-default trap again as a Thread C lie reminder. We will look at first-class functions and the functional-Python toolkit (`map`, `filter`, `reduce`, `operator`, `functools.partial`) and ask honestly when each is the right tool versus when a comprehension is.


By the end, you should be able to read any reasonable piece of Python control flow without surprise, and you should know which of Python's many "ways to do this" is the Pythonic one for any given case.


## 6.1 Conditionals: if, elif, else


Python's conditional is `if`, with optional `elif` and `else` branches:


```
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"
```


Two refinements come up daily.


**The conditional expression (ternary).** When the value depends on a single condition, a one-liner is often cleaner:


```
grade = "Pass" if score >= 60 else "Fail"
```


Read it left-to-right as "the value if condition else the alternative." Use ternary when the expression is short and the alternatives are simple; switch to a full if/else when either side is complex. The Pythonic rule of thumb: if the line wraps, the ternary is too long for its own good.


**The walrus operator `:=` (3.8+).** When you need to bind a value as part of an expression and reuse it:


```
# Without walrus:
data = read_chunk(stream)
while data:
    process(data)
    data = read_chunk(stream)

# With walrus:
while data := read_chunk(stream):
    process(data)
```


The walrus binds `data` to the value returned by `read_chunk(stream)` and uses that value as the condition. The loop body sees the same binding. The pattern is most useful in `while` loops over generator-like sources and in `if` statements where you want to test a value and use it.


Walrus is mildly controversial. It was a debated PEP (PEP 572) precisely because it adds a way to combine binding and expression that previously required separation. Use it where it makes code clearly shorter and clearer; do not use it as a flex.


## 6.2 Loops: for and while


Python's `for` loop is a *for-each*: it iterates over the elements of an iterable, not over an index range:


```
for item in items:
    process(item)
```


If you want both the index and the value, use `enumerate`:


```
for i, item in enumerate(items):
    print(f"{i}: {item}")

for i, item in enumerate(items, start=1):
    print(f"{i}: {item}")    # 1-indexed
```


If you want to iterate two sequences in parallel, use `zip`:


```
for name, score in zip(names, scores):
    print(f"{name}: {score}")
```


`zip` stops at the shortest input. If you need to iterate to the longest with fill values, use `itertools.zip_longest`. If you need to ensure the inputs are equal length (and raise otherwise), use `zip(..., strict=True)` (3.10+):


```
for name, score in zip(names, scores, strict=True):
    ...
# Raises ValueError if names and scores have different lengths
```


The `strict=True` option is a small piece of defensive coding that catches a common bug (mismatched-length parallel sequences) at the point of iteration.


The `while` loop tests a condition and runs the body until the condition is false:


```
while not stream.exhausted:
    chunk = stream.read()
    process(chunk)
```


For most loops, `for` over an iterable is more Pythonic than `while` with an explicit counter. Use `while` when you genuinely have a condition-based loop (read until exhausted, retry until success, run forever).


### The else clause on loops


Python's most under-used loop feature: both `for` and `while` can have an `else` clause that runs *if the loop completes without breaking*:


```
for item in haystack:
    if item == target:
        print(f"found: {item}")
        break
else:
    print("not found")
```


If the `for` loop breaks (target found), the `else` block does not run. If the loop runs to completion without breaking (target not found), the `else` block runs. The name is confusing (it should perhaps have been `then` or `nobreak`), but the construct is genuinely useful for search-and-handle-not-found patterns.


The same applies to `while/else`: the `else` runs if the while-condition becomes false naturally, but not if the loop breaks.


Most Python programmers either love this feature or had to look it up the first time they saw it; few know it from training. It is a small lever for clean search/scan code.


### break and continue


`break` exits the innermost loop. `continue` skips to the next iteration. Both are standard. In nested loops, Python does not have a labeled break; if you need to break out of multiple loops, refactor into a function and use `return`, or use a flag variable. The lack of labeled break is occasionally cited as a Python wart; in practice, functions are short enough and the workaround is clean enough that it rarely matters.


## 6.3 The match Statement (3.10+)


Python 3.10 introduced structural pattern matching with `match` and `case`. It is more than a switch statement: it pattern-matches against literal values, class shapes, tuple/list shapes, dict shapes, and combinations.


The simplest use, as a switch:


```
match command:
    case "north":
        move(0, 1)
    case "south":
        move(0, -1)
    case "east":
        move(1, 0)
    case "west":
        move(-1, 0)
    case _:
        raise ValueError(f"unknown command: {command}")
```


The `_` pattern matches anything; it is the default case.


Where match gets interesting is structural matching:


```
match point:
    case (0, 0):
        print("origin")
    case (x, 0):
        print(f"on x-axis at {x}")
    case (0, y):
        print(f"on y-axis at {y}")
    case (x, y):
        print(f"point at ({x}, {y})")
```


The patterns destructure the tuple and bind variables. The first matching case runs; others are skipped.


Class patterns:


```
@dataclass
class Click: x: int; y: int
@dataclass
class KeyPress: key: str

match event:
    case Click(x=x, y=y):
        handle_click(x, y)
    case KeyPress(key="q"):
        quit()
    case KeyPress(key=k):
        handle_key(k)
```


This matches by class *and* by attribute value. The first case matches any `Click` and binds the `x` and `y` attributes. The second matches a `KeyPress` only if `key == "q"`. The third matches any `KeyPress` (with `q` already handled by the previous case).


OR patterns:


```
match cmd:
    case "quit" | "exit" | "q":
        return
    case "help" | "?":
        show_help()
```


Guard clauses (extra `if` conditions):


```
match number:
    case n if n &#x3C; 0:
        print(f"negative: {n}")
    case n if n == 0:
        print("zero")
    case n if n > 0:
        print(f"positive: {n}")
```


A subtle but important rule: bare names in case patterns *bind*, they do not *match*. So:


```
RED = 0
GREEN = 1
BLUE = 2

match color:
    case RED:        # BUG: this binds `RED` to whatever color is, always matches!
        print("red")
```


To match against the value of a constant, you need a dotted name (so the parser knows it is a lookup, not a binding):


```
import colors

match color:
    case colors.RED:
        print("red")
```


Or use class patterns / literal patterns where the name is clearly a value. This trap catches every Python programmer once.


`match` is one of the modern Python features that LLMs underuse. Many code generators still emit if/elif chains for what would be a clean match block, partly because match was new at the time of their training cutoff. When you see an opportunity, use match: it is faster, clearer, and more amenable to static analysis.


## 6.4 Function Parameter Conventions


Python's function-definition syntax has accumulated several refinements over the years. The full surface area is more than you usually need; the parts that come up daily are worth knowing.


```
def f(a, b, c=10, *args, d, e=20, **kwargs):
    ...
```


- `a`, `b`: positional or keyword parameters. Caller can pass `f(1, 2)` or `f(a=1, b=2)`.
- `c=10`: positional or keyword with a default.
- `*args`: variable positional arguments, collected into a tuple.
- `d`, `e=20`: keyword-only parameters. Caller *must* pass them by name: `f(1, 2, 3, d=4)`, not `f(1, 2, 3, 4)`. Anything after `*args` (or after a bare `*`) is keyword-only.
- `**kwargs`: variable keyword arguments, collected into a dict.


Python 3.8+ added positional-only parameters with the `/` separator:


```
def f(a, b, /, c, d, *, e, f):
    ...
```


- `a`, `b`: positional-only. Caller must pass by position: `f(1, 2, ...)`. `f(a=1, ...)` would be an error.
- `c`, `d`: positional-or-keyword (the default).
- `e`, `f`: keyword-only (after `*`).


When do you want these?


**Keyword-only** for parameters whose meaning would be unclear by position. A function like `connect(host, port, timeout, retries, encrypted)` is much clearer when called as `connect("db.example.com", 5432, timeout=30, retries=3, encrypted=True)` than as `connect("db.example.com", 5432, 30, 3, True)`. Forcing keyword-only on `timeout`, `retries`, `encrypted` documents the API and prevents accidentally-passing-True-as-retries bugs.


**Positional-only** for parameters whose name is an implementation detail that should not be part of the API. `int(value, base=10)` could in principle accept `int(value=42)`, but the parameter name `value` is not the API; the *positionality* is. Marking `value` positional-only means the function author can rename the parameter without breaking callers. This is rare in application code; it is common in library code where API stability matters.


The general modern guidance: most parameters should be positional-or-keyword (the default). Use keyword-only for clarity-on-call-site. Use positional-only only when you have a specific reason. A good rule of thumb: if a parameter is a boolean flag, make it keyword-only, because boolean positional arguments are a notoriously bad readability practice.


## 6.5 *args and **kwargs


The `*args` and `**kwargs` patterns collect variable arguments into a tuple and a dict respectively. They are useful for two common patterns: writing wrapper functions and accepting open-ended configuration.


Wrapper functions:


```
def with_logging(func):
    def wrapper(*args, **kwargs):
        print(f"calling {func.__name__}")
        result = func(*args, **kwargs)
        print(f"returned {result}")
        return result
    return wrapper
```


The wrapper accepts any arguments the original function takes, by collecting them into `args` and `kwargs` and then passing them through with `*args, **kwargs` in the call. This is the backbone of decorators (Chapter 10).


Accepting open-ended config:


```
def configure(**options):
    for key, value in options.items():
        setattr(self, key, value)
```


The function takes any keyword arguments and uses them as configuration. This is flexible but loses type safety; for serious config, a Pydantic model or dataclass is usually better.


A particularly useful pattern: forwarding kwargs to a sub-function:


```
def process(items, **kwargs):
    """Process items with options passed to the underlying transform."""
    return [transform(item, **kwargs) for item in items]
```


The wrapper does not need to know what options `transform` accepts; it just passes them through.


## 6.6 The Mutable-Default Trap (Reminder)


Function parameter defaults are evaluated once at function-definition time, not once per call. The mutable-default trap (`def f(items=[]):`) is one consequence; we worked through it in Chapter 2 §2.13 and revisit it in Chapter 7 §7.2 (dataclasses' `default_factory`) and Chapter 27 §27.5 (the 60-second review checklist). Ruff's `B006` rule catches the syntactic form automatically; the `lambda i=i:` default-binding idiom in Chapter 10 §10.1 uses the same evaluation-at-definition behavior as a *feature* rather than a trap. See those sections for the full treatment.


## 6.7 Functions as Objects


Python's functions are *objects*. They have attributes, can be passed around, can be returned, can be stored in data structures:


```
def add(x, y):
    return x + y

f = add                       # binding to a function object
add.__name__                  # 'add'
add.__doc__                   # the docstring, if any
fns = {"add": add, "sub": lambda x, y: x - y}    # a dict of functions
fns["add"](2, 3)              # 5
```


This first-class function-hood is what makes decorators, callbacks, dispatch tables, and the entire functional-programming style in Python possible. Coming from Java, where you need a `Function&#x3C;T, R>` interface and a `lambda` syntax just to pass a function, Python's "functions are just objects" is liberating.


## 6.8 Closures (Preview)


A closure is a function that *remembers* the variables from its enclosing scope. We do the full treatment in Chapter 10; for now, the basic shape:


```
def make_adder(n):
    def add_n(x):
        return x + n          # `n` is from enclosing scope
    return add_n

plus_5 = make_adder(5)
plus_5(3)                     # 8
```


The inner function `add_n` is a closure over `n`. Each call to `make_adder` creates a new closure with its own `n`. Closures are the basis of decorators, callbacks-with-state, and many functional patterns. The mechanism by which they work and the late-binding traps are detailed in Chapter 10.


## 6.9 Functional Python: map, filter, reduce, operator


Python has the functional-programming toolkit from the LISP family, in a slightly Pythonic form. The four staples are `map`, `filter`, `functools.reduce`, and the `operator` module.


**map(fn, iterable)** applies a function to each element of an iterable, returning a lazy iterator:


```
squared = map(lambda x: x * x, range(10))
list(squared)        # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]
```


Pythonically, you usually write this as a comprehension:


```
squared = [x * x for x in range(10)]
```


The comprehension is shorter, clearer, and does not require `lambda`. `map` earns its keep when you already have a named function: `map(str.upper, words)` is cleaner than `[s.upper() for s in words]`. Marginal preference either way.


**filter(predicate, iterable)** keeps elements for which the predicate is truthy:


```
even = filter(lambda x: x % 2 == 0, range(10))
list(even)           # [0, 2, 4, 6, 8]
```


Pythonically, again, a comprehension is usually clearer:


```
even = [x for x in range(10) if x % 2 == 0]
```


`filter(None, iterable)` keeps truthy elements (drops zero, empty string, etc.); this idiom is occasionally useful.


**functools.reduce(fn, iterable, initial)** folds the iterable with a binary function:


```
from functools import reduce
total = reduce(lambda a, b: a + b, range(10), 0)    # 45
```


`sum` does this case directly. `reduce` is the right tool when you need a custom binary operation:


```
from functools import reduce
import operator
product = reduce(operator.mul, range(1, 6), 1)    # 5! = 120
```


**operator** is a module of all the standard operators as functions:


```
import operator
operator.add(2, 3)      # 5
operator.itemgetter("name")(person)    # person["name"]
operator.attrgetter("name")(person)    # person.name
operator.methodcaller("upper")("hello")    # "HELLO"
```


The `itemgetter`, `attrgetter`, and `methodcaller` factories produce small callable objects useful as `key=` arguments to `sorted`, `max`, `min`:


```
records.sort(key=operator.itemgetter("score"))
people.sort(key=operator.attrgetter("name"))
```


These are slightly faster than the equivalent lambdas (`lambda r: r["score"]`) because the implementation is in C. For frequently-called keys, the difference is real; for one-time sorts, either is fine.


**functools.partial(fn, *args, **kwargs)** binds some arguments of a function and returns a new function:


```
from functools import partial

def greet(greeting, name):
    return f"{greeting}, {name}"

hello = partial(greet, "hello")
hi = partial(greet, "hi")

hello("Aiyana")    # "hello, Aiyana"
hi("Wen")          # "hi, Wen"
```


`partial` is useful for adapting function signatures to API requirements (e.g., a callback API that expects a function of one argument; you have a function of two; `partial` binds one). It is the Python equivalent of currying, though not quite the same in formal terms.


## 6.10 When to Use Functional Style vs Comprehensions


The Pythonic stance is *prefer comprehensions for transformations and filters; reach for the functional tools when they fit specific needs*.


When a comprehension is the right tool:


- Simple `transform(x)` with optional filter.
- Building a new collection from a sequence.
- Code where the per-element operation reads more clearly as an expression than as a function call.


When the functional toolkit is the right tool:


- The transformation is a named function (`map(str.strip, lines)` reads more directly than `[s.strip() for s in lines]`).
- You are composing several operations and the lazy-iterator chain is helpful for memory (`map`/`filter` are lazy; comprehensions produce a list eagerly).
- You need a `key=` function for `sorted`, `max`, `min`: `operator.itemgetter` and `operator.attrgetter` are the right tools.
- You are folding with a non-trivial binary operation: `functools.reduce` with an `operator` function.
- You are creating a partially-applied function: `functools.partial`.


A note on the `operator` module: it earns its keep less for the basic arithmetic functions (which are easy to express with lambdas) and more for `itemgetter` / `attrgetter` / `methodcaller`, which are awkward to express with lambdas. Reach for `operator` when you need those three.


## 6.11 AI Collaboration Sidebar: Prompt Comparison


**Task.** Write a function that takes a list of dicts (each with a `score` field) and returns the list sorted descending by score, with ties broken by `name`.


**Prompt A (vague):** "Sort a list of dicts by score descending."


Likely response:


```
def sort_by_score(records):
    return sorted(records, key=lambda r: r["score"], reverse=True)
```


This sorts by score but does not break ties by name; the order of records with the same score is the input order (stable sort).


**Prompt B (specific):** "Sort a list of dicts by score descending; for records with the same score, break ties by name ascending. Use `operator.itemgetter` for the key. Type-hint the function."


```
from operator import itemgetter
from typing import Iterable, Mapping

def sort_records(records: Iterable[Mapping]) -> list[Mapping]:
    """Sort records by score descending; ties broken by name ascending."""
    # Sort stably by name first (ascending), then by negative score (descending)
    # so the final sort has the right multi-key behavior.
    by_name = sorted(records, key=itemgetter("name"))
    return sorted(by_name, key=lambda r: -r["score"])
```


Or, more elegantly:


```
def sort_records(records):
    return sorted(records, key=lambda r: (-r["score"], r["name"]))
```


The tuple-key approach uses Python's lexicographic tuple comparison: smaller `-score` comes first (which means *higher* score comes first), then smaller name comes first.


The diagnostic difference: vague prompts produce simple-looking code that misses the tie-breaking requirement. Specific prompts produce code that handles the full spec. The skill is to know what your sort key should be (and to articulate it).


## 6.X Exercises


### Concept Check


**Q1.** What does this print?


```
for i in range(5):
    if i == 3:
        break
else:
    print("completed")
```


Vs:


```
for i in range(5):
    if i == 3:
        pass    # not break
else:
    print("completed")
```


Explain in your own words what the `else` clause on a `for` loop means.


**Answer:** The first prints nothing (no output). The second prints `completed`.


The `else` clause on a `for` loop runs if and only if the loop completes *without breaking*. In the first version, `break` exits the loop when `i == 3`, so the loop did not complete; the `else` is skipped. In the second version, the loop runs all 5 iterations to completion; the `else` runs.


The naming is unfortunate. `else` suggests "otherwise," which is confusing here. A better name would have been `then` or `nobreak`. The construct is useful for "search until found or run out of options" patterns: the loop body breaks if found, the else handles not-found.


```
for item in haystack:
    if item == target:
        process(item)
        break
else:
    raise NotFound(f"{target} not in haystack")
```


This is one of those small Python features that, once you know it, you wonder how you ever wrote search-and-handle-not-found code without it.


**Q2.** Why is this code subtle?


```
def make_adders():
    adders = []
    for n in [1, 2, 3]:
        adders.append(lambda x: x + n)
    return adders

ads = make_adders()
print(ads[0](10), ads[1](10), ads[2](10))
```


What does it print, and what is the fix?


**Answer:** It prints `13 13 13`. The bug is the late-binding closure pattern (Chapter 2's lie #5 preview). All three lambdas close over the same `n` variable, which after the loop holds the value 3. Each call to `ads[i](10)` evaluates `10 + n` where `n == 3`.


The fix is to bind the current value of `n` as a default argument:


```
def make_adders():
    adders = []
    for n in [1, 2, 3]:
        adders.append(lambda x, n=n: x + n)
    return adders
```


Now each lambda has its own `n` parameter, defaulted to the value of the outer `n` *at definition time*. Calls produce `11`, `12`, `13`.


The Pythonic alternative is a factory function:


```
def make_adder(n):
    def add(x):
        return x + n
    return add

def make_adders():
    return [make_adder(n) for n in [1, 2, 3]]
```


Each call to `make_adder` creates a new closure over its own `n`. Same result, clearer mental model. Chapter 10 develops closures formally.


**Q3.** A common Python interview question: explain the difference between `*args`, `**kwargs`, and what `*` alone means in a function signature.


**Answer:**


- `*args` collects all *positional* arguments not bound to a named parameter into a tuple named `args`.
- `**kwargs` collects all *keyword* arguments not bound to a named parameter into a dict named `kwargs`.
- `*` alone (with no following name) is a marker: parameters after it are *keyword-only* and do not accept positional values.


Example:


```
def f(a, b, *args, c, d=10, **kwargs):
    print(a, b, args, c, d, kwargs)

f(1, 2, 3, 4, c=5)
# 1 2 (3, 4) 5 10 {}
f(1, 2, c=5, extra=99)
# 1 2 () 5 10 {'extra': 99}
```


The `*` separator without an args name:


```
def g(a, b, *, c, d):
    ...   # c and d are keyword-only
g(1, 2, c=3, d=4)    # ok
g(1, 2, 3, 4)        # TypeError: too many positional arguments
```


`*` after a parameter list means "no more positional arguments allowed; the rest are keyword-only." This is more common than `*args` for designing API: when you want to force certain parameters to be passed by name for clarity, use `*` (without args) to mark the boundary.


**Q4.** Pick a single-line transformation: "uppercase all strings in a list of strings." Show three Pythonic ways to express this and rank them by readability. Which would you actually use in production?


**Answer:**


Three ways:


```
# 1. List comprehension
upper = [s.upper() for s in strings]

# 2. map with method reference
upper = list(map(str.upper, strings))

# 3. map with lambda
upper = list(map(lambda s: s.upper(), strings))
```


Ranking by readability:


1. **List comprehension** is the most idiomatic Python. It reads as "the uppercase of s for each s in strings."
2. **map with method reference** (`map(str.upper, strings)`) is concise and avoids the lambda. The slight cost is that `map` returns an iterator, so you need `list(...)` if you want a list. Some Python programmers find this preferable because `str.upper` reads directly as the operation; others find `map`-and-`list` slightly stilted.
3. **map with lambda** is the worst of the three: it has all the verbosity of `map` plus a redundant lambda. There is no case where you should prefer this over either of the above.


In production, I would use option 1 (list comprehension) for almost all cases. The map-with-method-reference form is acceptable when you have a chain of operations where the lazy-iterator semantics matter for memory, or when the method reference reads more naturally than the comprehension. For one-line transformations, the comprehension wins on readability.


**Q5.** This code raises a SyntaxError. Why?


```
def f(a, b, **kwargs, c=10):
    ...
```


What is the rule about parameter order, and what is the correct way to express the intent (assuming you want `c` to be a keyword-only parameter with a default)?


**Answer:** Python's parameter-order rule is strict:


1. Positional-or-keyword (with optional defaults)
2. `/` separator (3.8+) to end positional-only
3. `*args` or bare `*`
4. Keyword-only parameters (after `*args` or `*`)
5. `**kwargs`


`**kwargs` must come *last*. You cannot have a parameter after `**kwargs`; the syntax does not allow it.


To make `c` a keyword-only parameter, move it before `**kwargs`:


```
def f(a, b, c=10, **kwargs):
    ...
# c is positional-or-keyword; can be passed as f(1, 2, 3) or f(1, 2, c=3)

# To force c to be keyword-only:
def f(a, b, *, c=10, **kwargs):
    ...
# c must be passed as f(1, 2, c=3); f(1, 2, 3) is an error
```


The bare `*` is the keyword-only marker. After it, any parameter is keyword-only.


**Q6.** Compare `if/elif` chains and `match` statements for this task: dispatch on the type of an exception class to choose a recovery strategy.


```
# if/elif version:
if isinstance(e, ConnectionError):
    retry_with_backoff()
elif isinstance(e, ValueError):
    log_and_skip()
elif isinstance(e, FileNotFoundError):
    create_default()
else:
    raise

# match version:
match e:
    case ConnectionError():
        retry_with_backoff()
    case ValueError():
        log_and_skip()
    case FileNotFoundError():
        create_default()
    case _:
        raise
```


Is one preferable? Are there gotchas?


**Answer:** Both work. Which is preferable depends on context.


`match` is generally cleaner for dispatch on type or shape. The class patterns (`ConnectionError()`) match by class without binding any attributes. Once the patterns get more complex (matching by message content, by attribute values, by combinations), match's syntax remains clean while if/elif chains get unwieldy.


`if/elif` is more flexible: you can have arbitrary conditions in each branch, you can use `or` to combine conditions, you can short-circuit on the first true condition. For simple type dispatch, the difference is minor.


The gotchas of `match`:


1. *Bare names bind, not match.* `case Exception:` would bind the variable `Exception` to `e`, not test type. You need `case Exception():` (with parens) for type matching.
2. *Order matters.* If `ValueError` and `IsADirectoryError` both could match, the first matching case wins. `IsADirectoryError` is a subclass of `OSError`, so put more-specific cases before more-general ones.
3. *Catching by `case _:` is not the same as `case Exception:`*. The underscore matches anything; using `Exception()` for the same purpose is fine but slightly redundant.


For exception dispatch specifically, `except SpecificError:` clauses in a try/except block are usually more natural than match: they integrate with Python's exception model and don't require explicit `match` on `e`.


The 2026 Pythonic preference: use match when you have genuine pattern matching (destructuring, alternative shapes, guards). For simple type dispatch, if/elif is still fine, and try/except is often more natural than either.


### Application Problems


**Q1.** Rewrite this code using `match`:


```
def describe_point(point):
    if isinstance(point, tuple) and len(point) == 2:
        x, y = point
        if x == 0 and y == 0:
            return "origin"
        elif x == 0:
            return f"on y-axis at {y}"
        elif y == 0:
            return f"on x-axis at {x}"
        else:
            return f"point ({x}, {y})"
    elif isinstance(point, dict) and "x" in point and "y" in point:
        return f"dict point ({point['x']}, {point['y']})"
    else:
        return "unrecognized"
```


**Answer:**


```
def describe_point(point):
    match point:
        case (0, 0):
            return "origin"
        case (0, y):
            return f"on y-axis at {y}"
        case (x, 0):
            return f"on x-axis at {x}"
        case (x, y):
            return f"point ({x}, {y})"
        case {"x": x, "y": y}:
            return f"dict point ({x}, {y})"
        case _:
            return "unrecognized"
```


The match version is dramatically shorter. The dict pattern `{"x": x, "y": y}` matches a dict with at least those two keys, binding the values. The tuple patterns handle the 2-tuple cases, with the more-specific origin pattern first.


Note: match patterns are tested in order; once a match is found, the rest are skipped. So the order (origin → y-axis → x-axis → general point) ensures the most specific case wins.


**AI sub-question.** *"Convert this if/elif chain to a Python 3.10+ match statement. Preserve the behavior exactly, including the order of specificity (origin first, then axes, then general point, then dict, then unrecognized)."* Verify: (1) the order of cases matches the original specificity ordering; (2) tuple patterns use `(0, 0)` not `(x, y) if x == 0 and y == 0` (cleaner); (3) the dict pattern uses `{"x": x, "y": y}` shorthand.


**Q2.** Aiyana has a function that processes clinical events with a configurable set of filters. She wants to expose the filters through keyword arguments while keeping a clean API. Design the function signature using keyword-only parameters and sensible defaults. The filters are: `min_age`, `max_age`, `include_unconfirmed` (bool), `regions` (list of strings, defaults to all regions).


**Answer:**


```
from typing import Iterable

def process_events(
    events: Iterable["Event"],
    *,
    min_age: int = 0,
    max_age: int = 200,
    include_unconfirmed: bool = False,
    regions: list[str] | None = None,
) -> list["Event"]:
    """Filter and process clinical events.

    Filters (all keyword-only):
        min_age: minimum patient age, inclusive. Default 0.
        max_age: maximum patient age, inclusive. Default 200.
        include_unconfirmed: include events with confirmed=False. Default False.
        regions: list of region codes to include. None means all regions.

    Returns the filtered events.
    """
    regions_set = set(regions) if regions is not None else None
    result = []
    for e in events:
        if e.age &#x3C; min_age or e.age > max_age:
            continue
        if not include_unconfirmed and not e.confirmed:
            continue
        if regions_set is not None and e.region not in regions_set:
            continue
        result.append(e)
    return result
```


Key choices:


- `*,` after `events` marks all subsequent parameters as keyword-only. Callers must write `process_events(events, min_age=18, max_age=65, regions=["NW", "SW"])`, never positional. This is much clearer than `process_events(events, 18, 65, False, ["NW", "SW"])`.
- `regions: list[str] | None = None` with the None-sentinel pattern. We avoid the mutable-default trap on `regions=[]` and use `None` to mean "no region filter."
- Inside the body, `set(regions)` converts the list to a set for O(1) membership tests during the filter loop.


**AI sub-question.** *"Design a Python function `process_events` that filters clinical events. Use keyword-only parameters for: min_age (int=0), max_age (int=200), include_unconfirmed (bool=False), regions (list[str] or None). Avoid the mutable-default trap. Convert the regions list to a set internally for fast lookups."* Verify: (1) `*,` marks the keyword-only boundary; (2) `regions: list[str] | None = None` not `regions=[]`; (3) internal conversion `set(regions)` for fast filtering; (4) the function handles `regions=None` correctly (meaning no filter).


**Q3.** Write a function `compose(*fns)` that takes any number of single-argument functions and returns a new function that applies them in left-to-right order. For example, `compose(str.strip, str.lower, len)("  Hello  ")` should be `5`. Include type hints (you can use `Callable`).


**Answer:**


```
from functools import reduce
from typing import Callable, TypeVar

T = TypeVar("T")

def compose(*fns: Callable) -> Callable:
    """Return a function that applies fns in left-to-right order."""
    def composed(x):
        return reduce(lambda acc, fn: fn(acc), fns, x)
    return composed


# Usage:
clean = compose(str.strip, str.lower, len)
clean("  Hello  ")    # 5
```


The implementation uses `reduce` to fold the functions: starting with `x`, apply each function in turn to the accumulator. The result is the value after all functions have been applied.


An equivalent loop-based version:


```
def compose(*fns):
    def composed(x):
        result = x
        for fn in fns:
            result = fn(result)
        return result
    return composed
```


Both are correct; the reduce version is more concise; the loop version is slightly clearer to readers unfamiliar with reduce.


For strict type-hinting (showing the input-output type chain), you would need a more elaborate typevar dance that the typing module does not directly support well. The simple `Callable` -> `Callable` form is the practical choice.


**AI sub-question.** *"Write a Python `compose(*fns)` that returns a function applying fns left-to-right. Use functools.reduce. Include type hints. Show an example."* Verify: (1) left-to-right order, not right-to-left (mathematicians' `compose(f, g)(x) == f(g(x))` is right-to-left; the question specifies left-to-right); (2) reduce, not a manual loop; (3) handles zero functions: `compose()(x) == x` (the initial accumulator is x); (4) handles one function: `compose(f)(x) == f(x)`.


**Q4.** Build a CLI argument validator using `match` statements. The CLI accepts commands like `up 5`, `down 3`, `left`, `right`, `quit`, `move 1 2`. Build a function `parse(args: list[str])` that returns a parsed action object (you can design the action types) or raises `ValueError` for unrecognized input.


**Answer:**


```
from dataclasses import dataclass


@dataclass
class Up: distance: int
@dataclass
class Down: distance: int
@dataclass
class Left: pass
@dataclass
class Right: pass
@dataclass
class Quit: pass
@dataclass
class Move: dx: int; dy: int


Action = Up | Down | Left | Right | Quit | Move


def parse(args: list[str]) -> Action:
    """Parse a CLI argument list into an Action."""
    match args:
        case ["up", n]:
            return Up(distance=int(n))
        case ["down", n]:
            return Down(distance=int(n))
        case ["left"]:
            return Left()
        case ["right"]:
            return Right()
        case ["quit" | "exit" | "q"]:
            return Quit()
        case ["move", dx, dy]:
            return Move(dx=int(dx), dy=int(dy))
        case _:
            raise ValueError(f"unrecognized command: {args}")
```


The match statement is well-suited here: each case matches a specific structural shape (a list of one, two, or three strings with specific contents). The literal patterns (`"up"`, `"down"`) match the command word; the variable patterns (`n`, `dx`, `dy`) bind the numeric arguments for later conversion.


A more defensive version would catch `ValueError` from `int()` and re-raise with a better message:


```
def parse(args: list[str]) -> Action:
    match args:
        case ["up", n] | ["down", n]:
            try:
                distance = int(n)
            except ValueError:
                raise ValueError(f"expected integer distance, got {n!r}")
            return Up(distance) if args[0] == "up" else Down(distance)
        # ... etc.
```


This is a small tradeoff between conciseness and error quality.


**AI sub-question.** *"Build a CLI command parser using Python 3.10+ match statements. Commands include 'up N', 'down N', 'left', 'right', 'quit', 'move X Y'. Use dataclasses for the action types. Raise ValueError for unrecognized input."* Verify: (1) the match patterns use list structural matching (`["up", n]`), not just dispatch on `args[0]`; (2) numeric conversion happens (the `n` from the pattern is a string, must be `int(n)`); (3) the `quit | exit | q` synonym handling uses match's `|` for OR patterns or a separate case; (4) the default `case _:` raises with a useful message.


### Think Deeper


**Q1.** The chapter argues that `match` statements should replace `if/elif` chains in many cases, but acknowledges that simple type dispatch is often clearer with `if/elif` or with `try/except` clauses. Argue (a) that Python should encourage `match` everywhere and deprecate the simpler dispatch patterns, and (b) that `match` should be reserved for genuine pattern matching and that the proliferation of `match` in simple cases is a regression. Which is the right answer for 2026?


**Answer:**


**(a) Encourage everywhere.** `match` is one of Python's most modern and most expressive constructs, and the only reason it isn't used universally is that programmers learned `if/elif` first and have not yet built the habit of reaching for `match`. The future Pythonic code uses `match` for any dispatch on values or shapes, because (1) the syntax is more declarative, (2) optimizers can specialize on `match` patterns (CPython's optimizer is just beginning to take advantage), (3) the pattern is more amenable to static analysis (a type checker can verify that all cases of an enum or a discriminated union are covered).


**(b) Reserved.** `match` was added to Python for *pattern matching* (destructuring class shapes, tuple shapes, dict shapes, with guards). Using it as a fancy `switch` is a misuse: it adds a heavier syntactic structure where a simple `if/elif` would have been fine. The proliferation of `match` for simple cases makes Python code look like Rust or Scala without bringing the corresponding benefits, and the slight performance edge (which is real, but rarely the bottleneck) does not justify the readability cost for trivial dispatch.


**(c) Right answer.** Both sides have merit; the 2026 Pythonic preference, in my view, is to use `match` when it earns its keep and `if/elif` when it doesn't.


`match` earns its keep when:


- You are dispatching on structure, not just value (e.g., is this a tuple of two ints, or a dict with specific keys, or an instance of a specific class with specific attributes).
- You are matching against several alternative shapes that benefit from the structural-decomposition syntax.
- You have guard clauses that combine value tests with structural matches.
- You are matching enum cases and want exhaustiveness checking from your type checker.


`if/elif` is still fine when:


- You are dispatching on a single value or a simple boolean condition.
- The conditions are not naturally structural (e.g., "if x is None and not strict").
- You have only two or three cases.


The 2026 reality is hybrid. Both constructs have their place. The community has been gradually adopting `match` over the past few years, and the trend is toward more uses, but `if/elif` is not deprecated and probably never will be.


**Q2.** The functional toolkit (`map`, `filter`, `reduce`) is widely considered less Pythonic than the comprehension-based equivalents. Argue that this preference is correct, and argue that it is wrong. What is your own view?


**Answer:**


**Correct preference.** The Pythonic philosophy is "there should be one obvious way to do it." For the common cases (transforming, filtering, mapping over a sequence), comprehensions are the one obvious way. The functional toolkit is a *second* way that does the same thing with more punctuation and less clarity. `map(lambda x: x * x, items)` requires you to introduce a lambda and call `list(...)` to get back a list, while `[x * x for x in items]` is shorter and reads more directly. The toolkit also reads more naturally to programmers from C-family languages who are used to "apply this function to each item" as a verbal description; the comprehension reads more naturally to programmers raised on the Pythonic style. The preference for comprehensions is part of what makes Python *Python* rather than a Lisp dialect; abandoning it would lose what makes the language feel coherent.


**Wrong preference.** The functional toolkit has genuine advantages that comprehensions lack. `map` and `filter` are lazy, returning iterators; comprehensions are eager, returning lists. For a chain of operations over a huge sequence, the lazy versions use less memory. `functools.partial` and `operator.itemgetter` produce reusable function objects that integrate cleanly with `sorted`, `max`, `min`, and `key=` arguments throughout the standard library. Reaching for the toolkit when it fits is not un-Pythonic; it is using the right tool. The blanket preference for comprehensions is a stylistic over-correction that has, over the years, made programmers ignore tools that would simplify their code.


**Own view.** The preference is mostly correct but slightly over-applied. For one-line transformations and filters, comprehensions are clearly better. For named-function-application without lambda, the toolkit (`map(str.upper, words)`) is acceptable and sometimes cleaner. For lazy chains over large data, the toolkit is the right tool (or, better, use generator expressions, which are lazy and Pythonic). For `key=` functions, `operator.itemgetter` and `operator.attrgetter` are the right tool. The healthy 2026 stance is to know both, prefer comprehensions for simple cases, and reach for the toolkit when it earns its keep. The dogma "use comprehensions, never use the functional toolkit" is too rigid; the dogma "the functional toolkit is more sophisticated, use it" is wrong-headed. Judgment is the right answer.


**Q3.** Imagine a Python without keyword arguments. All function calls are positional only. What would change about idiomatic Python code, and which parts of the language would become harder or impossible? Be specific.


**Answer:** A Python without keyword arguments would be a substantially worse language.


Most directly, large parts of the standard library and ecosystem would become unusable. `subprocess.run(["ls"], cwd="/tmp", capture_output=True, text=True)` becomes positional: `subprocess.run(["ls"], cwd_positional, capture_output_positional, text_positional)`, and the API author would have to decide a fixed order for every parameter. The order would inevitably be wrong for some users (you would frequently need to pass the third parameter while omitting the second). The current keyword-default behavior, where you specify only what you care about, would not be possible.


Function design would degrade. Functions with more than two or three parameters would be confusing to call: was `connect(host, port, timeout, retries, encrypted)` supposed to have `retries=3` and `timeout=30` or the other way around? Boolean parameters become unparseable at the call site: `f(True, False, True)` says nothing about what each True/False means.


The `**kwargs` pattern would disappear. Functions that wrap or forward to other functions (decorators, plugin systems, framework APIs) rely heavily on keyword forwarding. Without it, every wrapper would need to enumerate every parameter explicitly, which means wrappers cannot be generic.


Dict-and-config patterns would suffer. Tons of Python APIs use `**config` to accept open-ended configuration. Pydantic models use keyword arguments universally for instance construction. Without keyword arguments, every API would need to either invent a positional convention (brittle) or accept a dict as the first parameter (verbose).


Type hints would still work but be much less useful. The `name: type = default` syntax is most powerful with keyword arguments, because the parameter name is part of the API.


Several language features would be lost or weakened: `**kwargs`, the `*` keyword-only marker, the `**dict` unpacking idiom, the `**` merge in dict literals. The `dict(name=val, name=val)` constructor would not work.


The cumulative effect would be that Python becomes much more like C: positional, fragile, and ill-suited to API design. The language's expressive advantage over its peers is partly *about* the named-parameter culture; removing it would make Python significantly worse for the use cases it currently excels at.


The keyword argument is, in short, one of Python's most consequential design choices. The language without it would be a fundamentally different and much smaller language.


**Q4.** *PR review.* You are reviewing this `match`-statement handler from a teammate's PR:


```
RED = 0
GREEN = 1
BLUE = 2

def handle(color, brightness, signal):
    match (color, signal):
        case (RED, "stop"):
            apply_brake()
        case (GREEN, _):
            release_brake()
        case (_, signal) if brightness > 0.5:
            log_signal(signal)
        case _:
            pass
```


Identify three distinct bugs or anti-patterns in this code, ordered by severity. For each, name the chapter concept and the one-line fix.


**Answer (model exemplar):**


**Bug #1 (most severe): `RED`, `GREEN` bind as patterns instead of comparing.** Inside `case (RED, "stop")`, the bare `RED` does *not* compare the first element of the subject against the value 0 — it *binds* the first element to a new local name `RED`. The case matches *any* tuple whose second element is `"stop"`. The fix: use a dotted name (`case (colors.RED, "stop")`) or a literal pattern (`case (0, "stop")`), or convert the constants to an `Enum.RED` style enum value.


**Bug #2 (medium): the third case `case (_, signal) if brightness > 0.5` shadows the function parameter `signal`.** Inside the case body, `signal` refers to the *captured* second tuple element (also named `signal`), not necessarily the function's `signal` parameter. They happen to be the same value here only because the subject was `(color, signal)`, but if the subject expression were rearranged, a reader would be confused. Pattern bindings should not collide with outer-scope names. Fix: name the capture differently (`case (_, s)`) so the binding is locally distinct.


**Bug #3 (minor): the empty `case _: pass` clause.** Catch-alls that do nothing are an invitation to silently swallow future event types. A future signal added to the system will land here and be ignored. Fix: either log a warning (`log.warning("unhandled signal", color=color, signal=signal)`) or raise `ValueError(f"unhandled (color, signal): ({color}, {signal})")` so the gap is surfaced loudly when it occurs.


The first bug is the canonical "match-statement bare-name binds, doesn't compare" trap from §6.3, and the most likely to slip through review because the code *looks* like it compares — only running it on a non-red color reveals the bug. The 60-second checklist for `match` statements is: every constant in a case pattern must be either a literal, a dotted name, or a class pattern; bare names are bindings.


---


## Chapter Summary


Control flow in Python looks familiar from a distance and has small distinctive moves up close. The `for-else` clause runs when the loop completes without breaking. The `walrus` operator binds within an expression. The `match` statement does structural pattern matching, including class and dict shapes, with guards and OR patterns. The bare-name-binds rule is the one gotcha to remember.


Function parameters have grown more expressive over the years. `/` separates positional-only from positional-or-keyword (3.8+); `*` separates positional-or-keyword from keyword-only. `*args` collects positional, `**kwargs` collects keyword. The mutable-default trap is still a trap, and Ruff's `B006` rule will catch you if you forget.


Functions are objects, which makes Python a comfortable language for functional patterns. The functional toolkit (`map`, `filter`, `reduce`, `operator`, `functools.partial`) coexists with comprehensions; the Pythonic stance is to prefer comprehensions for simple cases and reach for the toolkit when it fits specific needs (named functions, lazy chains, sort keys).


We saw `match` replace a verbose if/elif chain for point-shape dispatch. We saw a CLI parser built around match's structural patterns. We saw a prompt comparison showing how vague prompts miss tie-breaking and specific prompts produce code that handles the full spec.


Chapter 7 turns to the data containers Python actually uses in 2026: dataclasses, Pydantic v2, TypedDict, NamedTuple, Protocols. The 80% of modern Python that lives at the data-and-behavior layer, with classical inheritance deferred until Chapter 12.

© Socratopia — socratopia.app← PreviousCollections — The Four Workhorses (and the Modern Containers)Next →Data + Behavior — Dataclasses, Pydantic v2, and Protocols•*The match bare-name-binds trap fools reviewers all the time — want to pin the 60-second checklist somewhere you'll actually see it?

Download FreeSocratopia · No reading required · No language barrier