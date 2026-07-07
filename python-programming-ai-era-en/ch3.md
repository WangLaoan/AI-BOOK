# Chapter 3: Pythonic Philosophy, the Zen, EAFP, and Where Python Contradicts Itself


Type `import this` at a Python prompt and the interpreter prints twenty short aphorisms attributed to Tim Peters. The block is called *The Zen of Python*, registered in 2004 as PEP 20, and it is the closest thing the language has to a stated philosophy. Most Python programmers have read it once. Some have it pinned above their desk. A surprising number have never reflected on which of its lines Python itself violates daily.


That last move is what this chapter is about. We will read the Zen line by line, but we are not going to do the usual reverent walk through it. We are going to engage *honestly*, the way a senior practitioner does after fifteen years of writing Python: we will name the lines Python honors faithfully, the lines Python aspires to and partly succeeds at, and the lines Python loudly contradicts in its own design. The discrepancy is not a failure of the language. It is what makes Python a *real* language rather than an ideology. Knowing where the contradictions are makes you a better Python programmer because it tells you where to apply judgment instead of doctrine.


After the Zen, we look at the two competing styles of error handling that Python provides, EAFP and LBYL, and at the deep design choice called duck typing that ties the language together. We meet Wen Park, our second protagonist, the OSS contributor who is the book's voice of *Pythonic*. And we set up the sixth and last of Thread C's lies, the AI failure mode that is most distinctively a 2026 problem: LLMs over-engineering Python with abstractions the language does not want.


## 3.1 Reading the Zen Honestly


Here is the full text, with annotations.


> *Beautiful is better than ugly.*


Honored. Python's syntax bends visibly toward readability. List comprehensions read like English. The `with` statement reads like English. Method names favor whole words (`startswith`, `lstrip`) over abbreviations.


> *Explicit is better than implicit.*


Mostly honored, with one famous exception. Python is explicit about scope (you have to write `global` or `nonlocal` to mutate an outer-scope name), explicit about imports (no implicit auto-import of every standard-library module), explicit about exception handling. The exception is `self`: instance methods receive the instance as their first argument, but the *call syntax* hides it (`obj.method()` looks like a zero-argument call, not a one-argument call). Some critics have pointed out that this is an asymmetry, since the *definition* makes `self` explicit but the *call site* hides it.


> *Simple is better than complex.*


Honored when Python can manage it. Often complicated by the next line.


> *Complex is better than complicated.*


Honored as aspiration. The standard library has plenty of examples of complex-but-coherent implementations (the import system, the descriptor protocol). It also has examples of complicated-but-confusing legacy (the `optparse`-then-`argparse`-then-`click`-then-`typer` sequence; the four ways to format a string).


> *Flat is better than nested.*


Honored. Python culture frowns on deeply nested code. Comprehensions and early returns are encouraged precisely because they flatten control flow.


> *Sparse is better than dense.*


Mostly honored. PEP 8 (the style guide) is sparse: blank lines between functions, blank lines between class sections, two blank lines between top-level definitions. Critics will point at one-line list comprehensions doing four operations as "dense," but the comprehension *itself* is sparse compared to the four-line for-loop it replaces.


> *Readability counts.*


Honored. This is the line that justifies all the other readability-leaning choices.


> *Special cases aren't special enough to break the rules.*


Aspired to. Python's data model tries to apply the same dunder protocol uniformly: `len(x)` works on anything with `__len__`, `iter(x)` on anything with `__iter__`. But Python has special cases: strings are iterable but iterating yields characters (which are themselves strings), creating an infinite-recursion footgun; tuples have special behavior around single-element forms `(x,)` because of grammar ambiguity; the operator `is` is uniquely non-overrideable.


> *Although practicality beats purity.*


Honored explicitly. This is Python's "we'd love to be elegant but we're shipping software" pressure valve. It is invoked whenever a design choice that is theoretically inferior wins because it is more practical.


> *Errors should never pass silently.*


Honored most of the time. `try: ... except: pass` is the canonical anti-pattern. The `print` function in Python 3 will fail rather than mojibake. Exceptions propagate by default.


> *Unless explicitly silenced.*


Honored. `except SpecificError: pass` is allowed when you really do mean it. `contextlib.suppress(IOError)` makes the intent explicit.


> *In the face of ambiguity, refuse the temptation to guess.*


Honored. Python does not implicit-convert strings to numbers (`"5" + 3` is a TypeError, not 8). It does not silently drop bytes/str mismatches.


> *There should be one, and preferably only one, obvious way to do it.*


**Loudly violated.** Python has at least four ways to format a string (`%`, `.format()`, f-strings, `Template`). Two ways to handle paths (`os.path` and `pathlib`). Three async paradigms in the standard library (`asyncio`, `threading`, `multiprocessing`). Two HTTP clients (`urllib` and the rich third-party `requests`/`httpx`). Six ways to iterate over a dict. PEP 20 says one obvious way; Python in practice has many. Many of these are historical accretions: the language did not delete the old way when it added the new one, because users had code that depended on the old way. This is a *practical* choice, not a *pure* one (line 9 wins over line 13).


> *Although that way may not be obvious at first unless you're Dutch.*


This is a Guido joke. (Guido is Dutch.) Honored as wit.


> *Now is better than never.*


Honored as a release philosophy. Python ships annual releases. Features get added when they are good enough, not when they are perfect.


> *Although never is often better than right now.*


The pressure valve on the previous line. Honored: many proposed features get deferred for years.


> *If the implementation is hard to explain, it's a bad idea.*


**Loudly violated.** The metaclass system is hard to explain. Descriptors are hard to explain. The `__getattr__`/`__getattribute__` distinction is hard to explain. The async event loop is hard to explain. The import system is hard to explain. Each of these is in the language because somebody needed it; each is a bad idea by the Zen's own criterion. The Zen, when stated literally, would have produced a smaller language.


> *If the implementation is easy to explain, it may be a good idea.*


The hedged corollary.


> *Namespaces are one honking great idea, let's do more of those!*


Honored. Modules, packages, classes, function locals, comprehension scopes, generator-expression scopes: Python is rich in scopes. The cost is that scoping rules become nontrivial (Chapter 10 returns to this).


So the Zen is mostly honored, partially violated, and the violations are exactly where Python made *practical* choices instead of *pure* ones. The most flagrant violations are the multiple ways to format a string, the GIL, and the difficulty of explaining things like metaclasses and async. The first is a historical artifact; the second is the price of a real production language.


A senior Python practitioner does not take the Zen as scripture. They take it as a *taste guide* and apply judgment. When you have a choice between two implementations and one is more Pythonic, the Zen tells you which one. When the language itself has handed you a non-Pythonic feature because the practical case demanded it, the Zen does not condemn you for using it.


This is the honest engagement the rest of this book practices. We will tell you what the Zen says about a design choice, then tell you what working Python in 2026 actually does, and you will calibrate.


## 3.2 EAFP vs LBYL


The two phrases stand for *easier to ask forgiveness than permission* and *look before you leap*. They describe two styles of writing code that has a possibility of failure.


LBYL checks preconditions before doing the operation:


```
if "key" in my_dict:
    value = my_dict["key"]
    process(value)
else:
    handle_missing()
```


EAFP attempts the operation and handles the exception:


```
try:
    value = my_dict["key"]
except KeyError:
    handle_missing()
else:
    process(value)
```


Python is famously EAFP-leaning. The community's instinct is to *try the thing*, catch the specific exception, handle the case. This is not just style. It reflects a deeper design choice in Python's data model: the language gives you fine-grained exceptions for almost every failure (KeyError, IndexError, AttributeError, TypeError, FileNotFoundError), and the cost of raising an exception is moderate but not catastrophic. So *programming against exceptions* is cheap enough to be practical.


Why does Python prefer EAFP? Three reasons.


**First**, EAFP is correct in the presence of races. Consider:


```
if os.path.exists(filename):
    with open(filename) as f:
        data = f.read()
else:
    data = ""
```


This *looks* safe, but between the `exists` check and the `open`, another process could delete the file. The LBYL version has a time-of-check-to-time-of-use race. The EAFP version does not:


```
try:
    with open(filename) as f:
        data = f.read()
except FileNotFoundError:
    data = ""
```


The exception triggers if and only if the open actually fails. No race.


**Second**, EAFP supports duck typing. If you write `LBYL`-style "check if `x` has a `read` method, then call it," you have implicitly limited yourself to objects that have *exactly* that method. With EAFP, you call `x.read()` and let the AttributeError tell you (if it does) that this object does not act like a file. The set of acceptable objects is broader.


**Third**, EAFP separates the happy path from the unhappy path visibly. The reader of EAFP code sees the normal flow as the main block and the failure case as a separate `except` block. LBYL code interleaves the two.


When is LBYL right? When the check is fundamentally cheaper than the operation, or when the operation has side effects you cannot undo. For example, before sending a network request to a service that charges per call, you might check that you have a valid API key, because the cost of the call exceeds the cost of the check. Before writing to a file, you might check that the directory exists, because creating-and-discovering-failure makes for confusing error messages.


The Pythonic instinct is *EAFP unless there is a reason for LBYL*. Code that uses LBYL by default looks defensive and over-engineered to a Python eye; code that uses EAFP feels natural.


This is one of those small dial-shifts where coming from another language matters. C# code is typically LBYL because exceptions are expensive in .NET and the type system makes checks cheap. Go code is LBYL because Go does not have exceptions at all (errors are values you check after each call). Python code is EAFP because exceptions are part of the toolkit, not a last resort.


### Definition: Duck Typing


*Duck typing* is the principle that an object's suitability for a use case is determined by what it can do, not by what type it claims to be. If an object has the right methods and they behave the way the calling code expects, the object is acceptable, regardless of its inheritance.


In plain language, this means: when a function expects "a file-like object," it does not check `isinstance(x, io.IOBase)`. It just tries to call `x.read()`, `x.write()`, `x.close()`, and trusts that anything providing those methods will work. If you pass a `StringIO`, a network socket, a custom class that implements the right interface, or a mock object, the function does not care.


The phrase comes from the saying *"if it walks like a duck and quacks like a duck, it is a duck."* The Pythonic translation is *"if it has `.read()` and `.write()`, it is a file."*


Python's standard library is built on duck typing. The `for` loop calls `__iter__()` on anything; the `in` operator calls `__contains__()`; the `len()` function calls `__len__()`; pickling calls `__getstate__()` and `__setstate__()`. None of these check the type. They check the *capability*. This is why you can write a custom class that drops naturally into Python's machinery: implement the right dunder methods and the language treats your class as a first-class participant.


## 3.3 The Pythonic Spectrum


"Pythonic" is the most-used and most-elusive word in the Python community. It describes code that follows the language's grain. Code that fights the grain is non-Pythonic. The judgment is largely aesthetic, but the aesthetics are consistent enough that experienced Python programmers can usually agree on whether a given snippet is Pythonic, even if they cannot fully articulate why.


Some examples of Pythonic-vs-non-Pythonic pairs.


Iterating with the index when you actually want the values:


```
# non-Pythonic, C-style
for i in range(len(items)):
    print(items[i])

# Pythonic
for item in items:
    print(item)
```


Iterating with the index when you really do want the index:


```
# non-Pythonic, manual counter
i = 0
for item in items:
    print(i, item)
    i += 1

# Pythonic
for i, item in enumerate(items):
    print(i, item)
```


Reading a file:


```
# non-Pythonic, C-style with manual close
f = open("data.txt")
try:
    contents = f.read()
finally:
    f.close()

# Pythonic
with open("data.txt") as f:
    contents = f.read()
```


Checking emptiness:


```
# non-Pythonic
if len(items) == 0:
    ...
if len(items) > 0:
    ...

# Pythonic
if not items:
    ...
if items:
    ...
```


Default values:


```
# non-Pythonic, conditional
if key in d:
    value = d[key]
else:
    value = default

# Pythonic
value = d.get(key, default)
```


Building dicts from pairs:


```
# non-Pythonic
d = {}
for k, v in pairs:
    d[k] = v

# Pythonic
d = dict(pairs)
# or
d = {k: v for k, v in pairs}
```


You will notice that the Pythonic versions are not always *shorter*. They are *more idiomatic*: they use the language's specific facilities (truthiness, comprehensions, context managers, the `enumerate` builtin) instead of generic patterns that would work in any language. The Pythonic version reads to a Python programmer the way a well-chosen English idiom reads to a native English speaker: it carries meaning beyond the literal words.


The line between Pythonic and Pythonic-by-rote is real and important. Comprehensions are Pythonic. *Four-deep nested comprehensions* are not Pythonic, they are clever. Truthiness checks are Pythonic. Relying on truthiness to silently distinguish empty-list-from-None is *fragile*, because both are falsy. Pythonic is taste; taste is judgment; judgment requires knowing the rules well enough to know when to break them.


## 3.4 Where Python Contradicts Itself


We have already seen the Zen's two big internal contradictions: the multiple-obvious-ways problem (string formatting, paths, HTTP) and the hard-to-explain-implementations problem (metaclasses, async). Let us add a few more contradictions that are particular to how Python actually runs.


**The GIL is un-Pythonic complexity hidden in plain sight.** Python advertises itself as easy to learn and as a clean abstraction over what the machine does. The GIL is neither: it is a runtime detail that breaks the natural mental model of "if I want this to be twice as fast, I run it on two cores." A beginner learning multithreading in Python writes a program that should be twice as fast and discovers it is the same speed or slower. The explanation involves several thousand words about the GIL, refcounting, and CPython's implementation of threads. This is the opposite of Pythonic. Python is moving to remove the GIL (PEP 703), with mixed results so far; Chapter 21 is the deep treatment. The point here is that the language is not as clean as it pretends.


**`async/await` adds function coloring.** Once you mark a function `async def`, you can no longer call it the way you call a regular function; you need `await` (or `asyncio.run`, or a task on an event loop). This split, sometimes called "function coloring" (the term was popularized by an essay called *What Color Is Your Function?*), is un-Pythonic: the language has invited a major asymmetry into the type of function-callable, and the asymmetry propagates through every API. A library that wants to support both sync and async usage often has to provide *two* APIs, one for each color. This is one obvious way? No. Async won the I/O-bound concurrency wars in Python, but it brought a real complexity tax with it.


**Multiple string formatting styles persist.** `"name: %s" % name` (C-style), `"name: {}".format(name)` (PEP 3101), `f"name: {name}"` (PEP 498, f-strings), and `string.Template("name: $name").substitute(name=name)` all do the same thing. The language could have deprecated the older two. It has not, because too much legacy code uses them, and Python's policy of "don't break working programs" outweighs the Zen's call for one obvious way. As a working programmer in 2026 you should write f-strings by default, recognize the others when you read them, and understand that the contradiction is real.


**`isinstance` and duck typing point in opposite directions.** The community preaches duck typing and discourages type checks. The same community provides `isinstance` and uses it routinely, especially since type hints (Chapter 11) became widespread. The 2026 reality is that production Python is partly duck-typed and partly type-checked, depending on whether the code is at a system boundary (API input, config) or in the interior of a module. The Zen says nothing about this hybrid; the community evolved into it.


These contradictions are not failures. They are evidence that Python is being used for everything from a one-line shell script to a hundred-million-line trading platform. A language used at that range of scale cannot be ideologically consistent. The contradictions are the *price of being useful*. Knowing them lets you write code that works with the language rather than against it.


## 3.5 The Anti-Pattern Catalog


A short list of patterns that are widely considered un-Pythonic, with quick diagnoses. Memorize this list; it will save you from many a Wen Park code review.


**Catching `Exception` (or worse, bare `except:`) to swallow all errors.**


```
# bad
try:
    do_stuff()
except:
    pass
```


This catches *everything*, including `KeyboardInterrupt` and `SystemExit`. It hides real bugs. If you really mean "ignore this specific failure," catch the specific exception. The bare `except` is almost never right.


**Using mutable default arguments (Chapter 2 §2.4).** Use `=None` and initialize inside the body.


**Comparing to `None` with `==`.**


```
if x == None:    # works but un-Pythonic
if x is None:    # Pythonic
```


`None` is a singleton; `is` is the natural test.


**Excessive `try`/`except` around code that does not need it.** Wrapping every line in try/except defeats the language's exception-propagation model. Catch at the boundary where you can do something useful.


**Re-implementing `dict.get`, `list.extend`, `str.startswith`, etc., by hand.** The standard library has the answer. Use it.


**Using `enumerate(range(...))` or `zip(range(...), ...)` instead of just `enumerate(...)`.** `enumerate` already gives you the index.


**Class-as-namespace for what should be a module.** If your class has no instances and no per-instance state, it should usually be a module of functions.


**One-line nested comprehensions doing four operations.** Comprehensions are Pythonic up to about two levels of nesting. Beyond that they become write-only code. Refactor to multiple steps or to a for-loop.


**Hungarian notation or other type prefixes on names.** `strName`, `iCount`, `lstUsers` are not Pythonic. Names should describe the thing's *role*, not its type.


**Capitalizing function names or lowercasing class names.** PEP 8 is clear: `snake_case` for functions and variables, `PascalCase` for classes, `SCREAMING_SNAKE_CASE` for constants. Mixed style irritates every Python reader.


## 3.6 Wen Park: The Voice of Pythonic


Wen Park is forty-four years old, lives in Vancouver, and has been writing Python since 2003. She started as a Mozilla engineer working on the build tooling for Firefox, moved to a string of small startups, and for the last six years has been an independent open-source maintainer. She is a core contributor to a popular Python data-validation library (think: imagine being a Pydantic-tier maintainer, with the corresponding pull-request volume), and she sometimes guest-edits PEP discussions. Her income comes from a mix of GitHub Sponsors, conference speaking, and contract reviews where companies pay her to read large code bases and write a report.


Her PR comments have a recognizable voice. They are short. They are direct. They almost always end with a one-sentence rule that is broader than the immediate change. They sometimes include the date of the PEP that introduced the right way (Wen has read every PEP and remembers the numbers).


Here is a recent comment she left on a PR from Aiyana's team at Beacon Health AI:


> *This function does three things and the name only describes one. The signature is `def process_patient(record)` but the body sends an email, writes a row to the audit log, and updates the model cache. Split it into three functions with names that describe what each does. Then the caller chooses which to call. The Pythonic rule: a function name should be a complete sentence about what the function returns or does. "process" is not a sentence.*


Wen's voice will appear throughout this book as the conscience for "is this Pythonic?" Her function-name principle just now will recur in Chapter 7 (dataclasses vs classes) and Chapter 12 (when classes are right). She will also appear in Chapters 10 (decorators and context managers), 11 (typing), 14 (standard library), 15 (tooling), 16 (testing), 29 (security), and 30 (capstone PR review).


Wen reads the most code of anyone in this book. She has seen every anti-pattern. She has also seen brilliant patterns that no textbook taught, because they came from people who had been writing Python for a decade and had absorbed the language's grain. When the book wants to say "this is what real Python practitioners *actually* do," Wen says it.


She has a particular complaint about LLMs. She filed a code review on a 200-line PR last month where Claude had written the entire file, and her comment said:


> *Six of these classes do nothing that a function would not do. Two of them are factories, returning configured instances of the third, which itself only holds three attributes that are never mutated. This is what AI-generated Python looks like when no one has told the model "default to functions." Replace the five classes that have no per-instance state with module-level functions. Keep the one that holds state, and even that one is a candidate for @dataclass.*


This is Thread C lie #6.


## 3.7 Thread C Lie #6: Over-Engineered Abstractions


Of all the lies AI tells about Python, this is the most distinctively a 2026 problem, and arguably the most important for the new working programmer to recognize.


LLMs trained on the world's open-source code have absorbed an enormous amount of object-oriented Java, C++, and C# alongside Python. When asked to "write a Python module for X," they often default to patterns that are correct *in Java* and *over-engineered in Python*. The patterns include:


**Factory classes for things that should be functions.** `class UserRepositoryFactory: def create(self) -> UserRepository: ...` where Python would just write `def get_user_repository(): ...`.


**Abstract base classes with one implementation.** `class AbstractDataSource(ABC): @abstractmethod def read(self): ...` followed by exactly one concrete subclass that is the only thing anybody ever uses. Python's duck typing makes the abstract class redundant.


**Singletons with custom metaclasses.** `class MySingletonMeta(type): _instances = {} ...` to enforce that only one instance exists. Python modules are already singletons; a module of functions or a module-level instance is the Pythonic equivalent.


**Manager classes that wrap a dict.** `class UserManager: def __init__(self): self._users = {}; def add(self, u): ...; def get(self, id): ...` is, with overwhelming probability, worse than just using a dict directly.


**Builders for things that have two parameters.** `Config.builder().with_host(h).with_port(p).build()` for a configuration that has two values. `Config(host=h, port=p)` is the Pythonic answer.


**Visitors and observers for things that don't need them.** Pattern-language enthusiasm is a Java tradition; Python's first-class functions and clear data model make most of the patterns unnecessary.


Why does the model do this? Two reasons.


First, the training data contains a lot of Java. The model has seen `class FooFactory` patterns ten thousand times and has internalized them as a default for "professional code." When asked to write Python, it sometimes generates Python-flavored versions of those patterns, because the patterns *look* like what professional code looks like in its training distribution.


Second, the model is rewarded by RLHF (reinforcement learning from human feedback) for code that looks polished and complete. A `class` with proper docstrings, methods, and an `__init__` looks more polished than a one-line function, even if the function is correct. The model has been nudged toward presentation, not toward minimalism.


The 2026 Pythonic answer to this is direct: *default to functions; reach for classes only when you have per-instance state that justifies them; reach for inheritance only when you actually have a tree of variations*. Chapter 7 develops the dataclass-first stance. Chapter 12 covers when classes are really right (state machines, frameworks like PyTorch and Django, GUIs).


When you review AI-generated Python, the question to ask is *"could this be a function?"* If yes, make it a function. The savings on cognitive load, file size, and future maintainability are large.


## 3.8 Putting It All Together: A Pythonic Refactor


Let us close the chapter with a concrete refactor. Here is a piece of code Aiyana inherited from a contractor at Beacon Health:


```
class PatientRecordValidator:
    def __init__(self, schema):
        self.schema = schema

    def validate(self, record):
        errors = []
        for field, rules in self.schema.items():
            if field not in record:
                if rules.get("required", False):
                    errors.append(f"Missing required field: {field}")
                continue
            value = record[field]
            if "type" in rules:
                if not isinstance(value, rules["type"]):
                    errors.append(f"Field {field} has wrong type")
            if "min_length" in rules:
                if len(value) &#x3C; rules["min_length"]:
                    errors.append(f"Field {field} too short")
        return errors


def process_patient_records(records, schema):
    validator = PatientRecordValidator(schema)
    valid_records = []
    invalid_records = []
    for record in records:
        errors = validator.validate(record)
        if errors:
            invalid_records.append((record, errors))
        else:
            valid_records.append(record)
    return valid_records, invalid_records
```


A first pass at making this more Pythonic. The `PatientRecordValidator` class has one instance variable and one method that uses it. It is a function dressed up as a class. The standard Pythonic move is to convert it to a function. The wider question is whether *any* of this code is right for 2026: in real practice, Aiyana would use Pydantic v2 for the validation, which gives her types, error reporting, and JSON-schema generation in one declaration. But assume for a moment we are not allowed to use Pydantic and we are operating at the dict-of-rules level.


```
def validate_patient_record(record, schema):
    errors = []
    for field, rules in schema.items():
        if field not in record:
            if rules.get("required", False):
                errors.append(f"Missing required field: {field}")
            continue
        value = record[field]
        if "type" in rules and not isinstance(value, rules["type"]):
            errors.append(f"Field {field} has wrong type")
        if "min_length" in rules and len(value) &#x3C; rules["min_length"]:
            errors.append(f"Field {field} too short")
    return errors


def partition_by_validation(records, schema):
    valid, invalid = [], []
    for record in records:
        errors = validate_patient_record(record, schema)
        if errors:
            invalid.append((record, errors))
        else:
            valid.append(record)
    return valid, invalid
```


The class is gone. The function is doing what the class's method did, with the schema passed in instead of held as state. The `process_patient_records` function becomes `partition_by_validation`, named after what it returns: a partition of records into valid and invalid.


A second pass: the inner loop in `partition_by_validation` is the standard "split a sequence by a predicate" pattern, and the Pythonic move is a tuple-unpacking comprehension or a one-pass partition. The cleanest implementation:


```
def partition_by_validation(records, schema):
    results = [
        (record, validate_patient_record(record, schema))
        for record in records
    ]
    valid = [r for r, errs in results if not errs]
    invalid = [(r, errs) for r, errs in results if errs]
    return valid, invalid
```


Two comprehensions, no explicit loop. The cost: we walk the list twice. For a few thousand records this is negligible; for millions we would revert to the one-pass version. Aiyana would profile before deciding.


A third pass, the one Wen would suggest: *use Pydantic v2*. The whole module collapses to:


```
from pydantic import BaseModel, ValidationError

class PatientRecord(BaseModel):
    patient_id: str
    name: str
    age: int
    notes: str | None = None

def partition_by_validation(raw_records):
    valid, invalid = [], []
    for raw in raw_records:
        try:
            valid.append(PatientRecord(**raw))
        except ValidationError as e:
            invalid.append((raw, e.errors()))
    return valid, invalid
```


Twelve lines of code replace fifty. Pydantic handles type checking, required-field enforcement, and structured error reporting. The schema is declarative, type-hinted, and self-documenting. The errors come back as a list of `{loc, msg, type}` dicts that downstream tooling can render nicely.


We have not formally covered Pydantic yet; Chapter 7 is its home. The point of showing it here is: the *most* Pythonic refactor of the original code is to throw most of it away and use the right library. Library awareness is part of the Pythonic instinct. Knowing when to write less, by knowing what already exists, is the deepest form of the skill.


## 3.X Exercises


### Concept Check


**Q1.** PEP 20 says *"There should be one, and preferably only one, obvious way to do it."* Yet Python has at least four string formatting styles (`%`, `.format`, f-string, `Template`), two HTTP clients in the standard library plus the third-party `requests` ecosystem, and `os.path` vs `pathlib`. Explain why these contradictions exist. What general property of language evolution do they illustrate, and what is the Pythonic response when you encounter them in real code?


Hint
Think about Python's policy on breaking old code. Why does the language keep old APIs around?


**Answer:** The contradictions exist because Python has a strong policy against breaking existing user code. When the community judges that an existing API has a flaw that justifies a new alternative (the `%`-formatting was inflexible; `os.path` was confusing; `urllib` was clunky), the language *adds* the new alternative without removing the old one. Existing code that uses the old API continues to work; new code can choose. The cost is that the language accumulates parallel APIs over time.


The general property: a language that lives long enough and is used widely enough accumulates "tombstones" of older designs the community has moved beyond but cannot delete. This is true of every old language (Java has its `Date` mess; JavaScript has `var` vs `let`; C++ has manual memory management vs smart pointers vs RAII). The Zen aspiration of "one obvious way" is a target, not a reality.


The Pythonic response: in code you *write*, use the modern way (f-strings, pathlib, the modern stdlib idioms). In code you *read*, recognize the older patterns so you understand what they do, but do not assume the old code is buggy just because it is old. When you have authority to refactor, modernize incrementally rather than mass-rewriting. The cost-benefit of "rewrite all the legacy `%`-format calls" is rarely worth it; the cost-benefit of "don't add new `%`-format calls" almost always is.


**Q2.** Compare the EAFP and LBYL versions of this task: *read a value from a dictionary if present, otherwise compute and store a default.* Show both versions. Then identify a real concurrency scenario where one of them has a subtle bug the other does not.


Hint
Think about what happens if two threads or two coroutines run the code at the same time.


**Answer:**


LBYL:


```
if key not in cache:
    cache[key] = compute_default()
value = cache[key]
```


EAFP:


```
try:
    value = cache[key]
except KeyError:
    value = compute_default()
    cache[key] = value
```


In single-threaded code both are correct. The interesting case is concurrent (threads, coroutines, or multiple processes sharing a dict via `multiprocessing.Manager`).


The LBYL version has a *time-of-check-to-time-of-use* race. Two threads can both see `key not in cache` (the check succeeds for both), both call `compute_default()` (so the default is computed twice, possibly with side effects), and both store the result. If `compute_default()` is expensive or has side effects (e.g., it makes a network request, or it returns objects with identity that downstream code compares with `is`), you have a duplication bug.


The EAFP version has the same race in the form shown above: two threads can both raise `KeyError`, both compute the default, both store. So EAFP alone is not enough.


The clean fix in both styles is to use a lock around the operation, or to use a primitive that is atomic by design. Python's `dict.setdefault` is atomic with respect to the GIL for a single key insertion:


```
value = cache.setdefault(key, compute_default())
```


This *also* has a subtle issue: `compute_default()` is evaluated *before* the `setdefault` call, so the default is always computed even if the key was already present. For an expensive default, the better pattern is `functools.lru_cache` or an explicit lock:


```
import threading
_lock = threading.Lock()

def get_or_create(cache, key):
    if key in cache:
        return cache[key]
    with _lock:
        if key in cache:           # check again under lock
            return cache[key]
        value = compute_default()
        cache[key] = value
        return value
```


The double-check pattern (check, lock, check again) is the standard fix. The lesson: EAFP and LBYL are stylistic choices in single-threaded code; in concurrent code, both can have races, and you need primitives or locks regardless of style.


**Q3.** Wen says *"a function name should be a complete sentence about what the function returns or does."* Critique the following function names and propose better ones if needed: `process`, `handle_data`, `do_request`, `make`, `update`, `validate_input_and_save_to_database_then_send_email`.


**Answer:**


- `process`: too generic. *What* does it process and *what* does it produce? Better: `compute_credit_score`, `parse_log_line`, `normalize_address`.
- `handle_data`: also too generic. "Handle" is the most evasive verb in programming. Better: `summarize_metrics`, `archive_old_records`, `enrich_with_demographics`.
- `do_request`: "do" is a non-verb. The function is presumably making an HTTP request and returning the response. Better: `fetch_user_profile`, `post_payment_intent`.
- `make`: usually fine as a factory verb (`make_handler`, `make_session`), but only when followed by what is being made. `make` by itself is uninformative.
- `update`: depends on what is updated. `update_user_email(user, new_email)` is informative. `update(thing, data)` is not.
- `validate_input_and_save_to_database_then_send_email`: too specific in the wrong way. The name is doing the job of a docstring. This is also Wen's other rule: a function name like this is a clue that the function is doing too many things. Split it: `validate_signup(data)` returns errors; `save_user(validated)` returns the saved object; `send_welcome_email(user)` does the email. Each function's name is a complete sentence. The caller composes them.


The principle: a good function name is a contract you can read once and remember. The verb is what the function *does*; the rest of the name is what it does it to. If you cannot describe the function in a verb-object phrase, the function is probably doing too many things.


**Q4.** Identify which of the following code snippets are Pythonic and which are not. For the non-Pythonic ones, write the Pythonic version.


(a)


```
result = []
for x in data:
    if x.is_valid():
        result.append(x.transform())
```


(b)


```
if len(items) > 0:
    process(items)
```


(c)


```
i = 0
while i &#x3C; len(items):
    do_thing(items[i])
    i += 1
```


(d)


```
try:
    value = mapping[key]
except KeyError:
    value = "default"
```


(e)


```
class StringUtilsFactory:
    @staticmethod
    def get_instance():
        return StringUtils()
class StringUtils:
    def reverse(self, s):
        return s[::-1]
```


**Answer:**


(a) Not Pythonic. The pattern is a list comprehension with a filter, the natural Pythonic form:


```
result = [x.transform() for x in data if x.is_valid()]
```


(b) Not Pythonic. Use truthiness:


```
if items:
    process(items)
```


(c) Not Pythonic. Manual index management when `for` would do:


```
for item in items:
    do_thing(item)
```


(d) Pythonic, though `mapping.get(key, "default")` is more concise if you only want the value:


```
value = mapping.get(key, "default")
```


The try/except version is still acceptable if `mapping` is something more complex than a dict (e.g., a custom class that has interesting behavior when accessed by key but does not support `.get()`).


(e) Aggressively not Pythonic. The factory class is pointless; the `StringUtils` class has no state and one method. Replace with a function:


```
def reverse(s):
    return s[::-1]
```


Or, more honestly, recognize that Python's slice already does this and you do not need a function at all. The "factory pattern wrapping a static method wrapping a one-line slice" is a textbook example of Thread C lie #6.


**Q5.** Why does Python provide both `is` and `==`? Could the language have done without one of them? What would be lost in either direction?


**Answer:** Python provides both because they answer different questions, and both questions are useful.


`is` asks *"are these two names referring to the same object?"* The answer is independent of the object's value. This is the right test for singletons (`None`, `True`, `False`), for "did this function return the special sentinel I gave it, or someone else?" tests, for performance-sensitive code that wants to short-circuit pointer-equality before doing expensive value comparison.


`==` asks *"do these two objects have equal value?"* The answer is determined by the objects' `__eq__` methods. This is the right test for almost all user-facing equality (is this user's score 100? is this string the password?).


Could Python live with only one? Consider each.


**Only `==`.** You would lose the ability to ask "is this exactly the same object?" without comparing values. For mutable objects this is sometimes the only correct question (two `Account` instances with the same balance may be different accounts; you might need to know which one this is). For singletons you would have to either special-case `None` in the language or compare by some other means. You could fall back to `id(a) == id(b)` (which is what `is` is, essentially), but the language would have lost a clean syntactic test.


**Only `is`.** You would lose value equality entirely, and the language would be unusable. `5 == 5` would be False unless you happened to have the same integer object both times. Strings would not compare equal. Lists would not compare equal. You would have to manually walk every comparison. The language would not survive.


So one direction (only `==`) is plausible but inconvenient; the other (only `is`) is fatal. Python keeps both because both are useful, and the canonical rule is `is` for identity (singletons, sentinels) and `==` for value.


**Q6.** In Python culture, code that uses `isinstance(x, SomeClass)` checks is sometimes criticized as "un-duck-typed." Yet the standard library and Pydantic both use `isinstance` heavily. Reconcile these.


**Answer:** The criticism is correct in the *general* case and wrong in the *specific* cases where `isinstance` is the right tool. The Pythonic instinct is duck typing: when a function expects something with a `.read()` method, it should just try to call `.read()` and let the AttributeError tell the truth. Adding `isinstance` checks limits the function to the listed types, which excludes legitimate duck-typed substitutes.


But `isinstance` is the right tool when you have actual type-dispatch concerns:


1. **At system boundaries.** When data comes from an API, a database, or a config file, validating its type before processing is a defensive measure that catches malformed input early. Pydantic does this.


2. **For implementing protocol methods that genuinely care about type.** `__eq__` typically checks `isinstance(other, type(self))` (or returns `NotImplemented` if the types differ), because cross-type equality usually does not make sense.


3. **For dispatch on types you control.** A `visit` function that does different things for different node types in an AST is a legitimate use of `isinstance` or `match` on type.


4. **For type-narrowing under static typing.** With pyright, `isinstance(x, str)` inside an `if` block narrows the type to `str` in that block, enabling the type checker to verify code that depends on `x` being a string.


The criticism is correct when `isinstance` is being used as a substitute for trusting duck typing. `def write(file): assert isinstance(file, io.IOBase); file.write(...)` is over-defensive; the assert blocks legitimate duck-typed file replacements (mocks, BytesIO, custom wrappers). Just call `.write()` and trust the duck.


The 2026 stance: duck-typing is the default; `isinstance` is the explicit choice when the type really does matter. Both have their place. Knowing which is which is the skill.


### Application Problems


**Q1.** You receive this PR from a junior engineer at your company:


```
class DataProcessorFactory:
    @staticmethod
    def create_processor(config):
        return DataProcessor(config)

class DataProcessor:
    def __init__(self, config):
        self.config = config
        self.results = []

    def process_one(self, item):
        if self.config.get("verbose"):
            print(f"Processing {item}")
        result = item ** 2 + self.config.get("offset", 0)
        self.results.append(result)
        return result

    def process_many(self, items):
        for item in items:
            self.process_one(item)
        return self.results

def run(items, config):
    factory = DataProcessorFactory()
    processor = factory.create_processor(config)
    return processor.process_many(items)
```


Refactor this to be Pythonic. Then write a 100-word PR comment justifying your changes (the kind of comment Wen would write). Then describe specifically what you would ask Claude to do if you wanted help writing the refactor.


**Answer:**


Refactor:


```
def process_items(items, *, offset=0, verbose=False):
    """Square each item and add offset; return the squared list."""
    if verbose:
        for item in items:
            print(f"Processing {item}")
    return [item ** 2 + offset for item in items]
```


The factory class, the processor class, and the wrapper `run` function collapse into one function. The configuration is passed as keyword arguments, which makes the function's contract explicit at the call site. The results list, which the original was *accumulating* on the instance, is just the return value of a comprehension. No state, no class, no factory.


**PR comment (Wen-style):**


> The factory is producing a single instance of a class whose only state is the input config. That is a function. The class is producing a list and storing it on `self.results`; that is also a function. The four moving pieces collapse to one function. Use keyword-only arguments for the config so the call site reads as a contract: `process_items(items, offset=10, verbose=True)`. No abstraction is being lost. If the config grows to a dozen keys, switch to a Pydantic Settings model. Until then, kwargs are clearer than a config dict.


**Asking Claude:**


> *"Refactor this Python module to be Pythonic by Wen Park's principles: prefer functions over classes when there's no per-instance state; collapse factory-pattern indirection unless we genuinely need polymorphism; use keyword-only arguments for configuration; return values from comprehensions rather than accumulating them in instance attributes. Show me the refactored module and explain in three bullet points what changed."*


Verify the response: (1) the `DataProcessor` class is gone; (2) the factory class is gone; (3) the resulting function has a docstring and type hints; (4) the function uses a comprehension, not an explicit list-append; (5) the model has not introduced new ceremony to "look professional" (e.g., `@dataclass` for the config when keyword arguments are sufficient).


**Q2.** A teammate writes EAFP code like this:


```
def get_user_name(user_dict):
    try:
        return user_dict["name"]
    except KeyError:
        return "Anonymous"
```


You suggest changing it to:


```
def get_user_name(user_dict):
    return user_dict.get("name", "Anonymous")
```


The teammate pushes back: "But Pythonic style is EAFP. You're suggesting LBYL." Respond to the teammate. Is `dict.get` EAFP or LBYL? Is the change justified, and why?


**Answer:** The teammate has misread the framing. `dict.get(key, default)` is neither EAFP nor LBYL; it is a *purpose-built method* that the dictionary type provides for exactly this use case. It does not check-then-fetch (LBYL), and it does not try-then-catch (EAFP). It does the thing in one operation.


The EAFP/LBYL distinction applies to *the choice between try/except and if/else around a primitive operation*. When the language has provided a method that does the thing you want directly, you use it. That is not a violation of EAFP; it is a recognition that the language is more expressive than the EAFP/LBYL dichotomy.


Three reasons to prefer `dict.get`:


1. **Intent.** `user_dict.get("name", "Anonymous")` reads as "give me the name, defaulting to Anonymous." The try/except version reads as "do this, and if it fails, do that," which is fine but less direct.
2. **Performance.** `dict.get` is implemented in C and is faster than setting up a try/except frame. The difference is negligible for a few calls, real for millions.
3. **Reach.** `dict.get` has no edge cases. The try/except version could catch a `KeyError` raised by some *unrelated* nested call you accidentally introduce later in the body. Limiting the try-block to the smallest possible operation is good practice, but if you can avoid the try-block entirely, that is better.


In short: EAFP is the right *style* when the language does not give you a more direct option. When it does (`.get`, `.setdefault`, `getattr(obj, name, default)`, `os.environ.get`, etc.), use it. Pythonic is not a slogan; it is judgment.


**AI sub-question.** *"This Python code uses a try/except KeyError to provide a default for a missing dict key. Show me the more idiomatic way using the built-in dict method, and explain in one sentence why it's not a violation of EAFP-style."* Verify: the response should use `dict.get`, not `setdefault` (which would also write the default into the dict, a different semantics), and the explanation should mention that `.get` is a purpose-built dict method that subsumes the EAFP-vs-LBYL choice.


**Q3.** Write a small Python module (~30 lines) that demonstrates the Zen line *"In the face of ambiguity, refuse the temptation to guess."* The module should contain at least one function where the *non-Pythonic* version would silently guess at the caller's intent, and the Pythonic version refuses, raising a clear error. Then add a brief docstring explaining the design choice.


**Answer:**


```
"""Demonstrate 'refuse to guess' on a unit-aware conversion function."""

from typing import Literal

Unit = Literal["seconds", "minutes", "hours", "ms"]


def to_seconds_naive(value, unit):
    """Convert value to seconds. Naive: guesses if unit is unknown."""
    # The temptation: assume the input is already in seconds if we don't recognize the unit.
    factors = {"seconds": 1, "minutes": 60, "hours": 3600, "ms": 0.001}
    return value * factors.get(unit, 1)   # &#x3C;-- silent guess: default to seconds


def to_seconds(value: float, unit: Unit) -> float:
    """Convert value to seconds. Refuses to guess.

    Raises:
        ValueError: if unit is not one of the recognized strings.
    """
    factors = {"seconds": 1, "minutes": 60, "hours": 3600, "ms": 0.001}
    if unit not in factors:
        raise ValueError(
            f"unknown unit: {unit!r}. Expected one of {sorted(factors)}."
        )
    return value * factors[unit]


if __name__ == "__main__":
    # The naive version silently treats "ticks" as seconds. The user does not learn
    # of the bug until much later, when their dashboard shows wrong numbers.
    print(to_seconds_naive(1000, "ticks"))   # 1000 (silent guess: assumes seconds)

    # The refuse-to-guess version fails loudly at the call site.
    try:
        print(to_seconds(1000, "ticks"))
    except ValueError as e:
        print(f"caught: {e}")
```


The design choice: when the function does not understand its input, it stops and tells the caller, rather than producing a plausible-but-wrong result that propagates silently into downstream computation. This is the Zen's *refuse to guess* in action, and it is one of the most underrated forms of correctness: a loud failure at the source is much cheaper to debug than a quiet wrong number in a dashboard three months later.


**AI sub-question.** Ask Claude: *"Write a Python function that converts a value to seconds given a unit. The function must follow the Zen of Python's 'refuse to guess' principle: if the unit is unrecognized, raise a clear error rather than defaulting silently. Use Python 3.10+ type hints and a Literal for the recognized units."* Verify: the response (1) raises an exception with a *helpful* message that includes the bad value and the allowed values; (2) uses `Literal[...]` for the type hint; (3) does not silently fall through.


**Q4.** The Python community's stated preference for duck typing is, in practice, increasingly hybridized with `isinstance` checks and type hints. Pick one real codebase or library (it does not have to be a famous one; one you have read or written is fine) and describe a specific place where it uses type checking instead of duck typing. Argue (a) why the type check is justified there, and (b) what a pure-duck-typing version would look like and what its drawbacks would be.


**Answer:**


Example: Pydantic's `BaseModel.__init__` accepts `**kwargs` and validates each one against the declared field types. Internally Pydantic uses `isinstance` (and more sophisticated type-checking) for every field: when you declare `age: int`, Pydantic checks that the incoming value is an int (or can be coerced to one, depending on `model_config`), and raises a `ValidationError` if not.


**(a) Why justified.** Pydantic's *entire purpose* is to enforce types at system boundaries. The library exists because production code wants a layer that converts untrusted JSON (or dicts, or query parameters, or environment variables) into trusted, type-checked objects. Duck typing at the boundary would defeat the library's reason for being: the whole point is that the input is *not yet known* to behave like the right type, and Pydantic's job is to verify. Type checking is not a violation of Python culture here; it is the library's core competency.


**(b) Pure-duck version.** A pure-duck-typing version of Pydantic would accept whatever the caller passes and let downstream code call methods on it. If the caller passes a string where an int is expected, downstream arithmetic would raise `TypeError`. The error would surface far from the source of the bad input, with a stack trace pointing at innocent arithmetic rather than at the malformed input. Debugging would be miserable. The library would not be usable as a boundary-validation layer; users would have to write their own validation, which is the problem Pydantic was created to solve.


So the duck-typing-versus-isinstance debate, at this layer, is really a debate about *where* you do the type check. Pydantic locates the check at the boundary, once, with rich error reporting. Pure duck typing locates the check implicitly, distributed across every method call. The Pydantic approach is better for production data flow; pure duck typing remains better for *internal* interfaces, where the type contracts are local and the cost of an isinstance check is not worth the loss of flexibility.


Pythonic in 2026 is the hybrid: types at boundaries (Pydantic, FastAPI, system-input layer), duck typing inside (functions calling each other in a module). The Zen accommodates both, even if it never quite said so.


### Think Deeper


**Q1.** PEP 20's *"there should be one, and preferably only one, obvious way to do it"* is one of Python's most-quoted lines, and it is also one of its most-violated. Argue (a) that the principle is the right aspiration for a programming language, (b) that the principle is wrong for a programming language used at Python's scale, and (c) state your own view on which philosophy is healthier in 2026 and beyond.


**Answer:**


**(a) Right aspiration.** A language with one obvious way to do each thing is easier to teach, easier to read code in, easier to standardize tooling around, and easier to maintain. When a beginner asks "how do I open a file in Python?" they should hear one answer: `with open(...) as f:`. They should not have to learn three (manual `open`/`close`, the `with` statement, the now-deprecated context-managed `closing`). The cognitive load of "and here are the four other ways you might see this in the wild" is a tax on every learner. The principle compresses the surface area of the language, which is a real form of design discipline. Languages that have wandered far from this principle (Perl, classic JavaScript) are notoriously hard to read at scale.


**(b) Wrong at Python's scale.** A language with three hundred million users across thirty years cannot enforce one-obvious-way without breaking enormous amounts of existing code. The choices are: break compatibility (and lose users), or keep old APIs alongside new ones (and accept the multiplicity). Python has consistently chosen the latter, and the choice is sound. The cost of fragmentation is real but bounded; the cost of breaking users is unbounded. A language used at Python's scale must sacrifice purity for compatibility. The Zen's *"although practicality beats purity"* line *is* the resolution.


**(c) View in 2026.** The principle is the right aspiration for *new* code. In a fresh project, you can be ruthless: one string-formatting style (f-strings), one path API (pathlib), one HTTP client (httpx), one logging system (structlog), one validation library (Pydantic), one CLI builder (Typer), one tooling system (uv + Ruff + pyright + pytest). The Zen can be enforced *within a project*. Across the ecosystem, multiplicity is inevitable and we live with it.


The healthier philosophy for the language as a whole is *Postel's law*: be liberal in what you accept (read code written in any of the old styles), be conservative in what you produce (write only the modern way). The Zen describes the producer side; legacy describes the consumer side. A skilled Python programmer in 2026 has internalized both. They produce modern code, they read old code without flinching, and they refactor incrementally when the cost-benefit allows. The Zen as scripture is unhealthy; the Zen as taste is essential.


**Q2.** Wen says that "default to functions; reach for classes only when you have per-instance state that justifies them." Argue the opposite: that defaulting to classes is sometimes correct in Python, and identify two specific situations where the class-first approach produces clearer code than the function-first approach.


**Answer:**


The opposite position: classes *are* sometimes the right default, especially when the code has long-term structural needs that functions cannot meet without ceremony of their own.


**Situation 1: A state machine with several methods and shared state.** Consider a parser that processes a stream of tokens, maintains a position pointer, builds an AST, and exposes operations like `consume`, `expect`, `parse_expression`, `parse_statement`. Implemented as functions, you would pass the state (tokens, position, partial AST) into every function and return the modified state. The function signatures become long, the state-threading is repetitive, and a stray off-by-one in one function silently corrupts state that downstream functions then operate on. Implemented as a class, the state lives on `self`, the methods are bound and short-named, the parser's lifecycle is clear, and tools that inspect or debug the parser can introspect a single object. The class is the natural unit.


**Situation 2: A framework participant.** When you are implementing a contract that a framework expects (a Django model, a PyTorch `nn.Module`, a FastAPI dependency, a Pydantic `BaseModel`, a pytest fixture class), the class is not optional; the framework is dispatching on classes and their methods. Defaulting to functions and trying to retrofit them into the framework is a fight against the framework's design. Use the class.


The Pythonic 2026 rule is more nuanced than "always default to functions":


- *Default to functions* when the code is internal, has no per-instance state, and is not implementing a framework contract.
- *Default to classes* when you have a state machine, when a framework expects a class, or when the data and the operations on it are tightly coupled and used together everywhere.


Wen's rule is correct for the *most common* case, which is "junior engineer wraps a function in a class because they think that is what professional code looks like." But the more general rule is contextual. Recognize the framework, recognize the state, and choose accordingly. Chapter 7 develops the dataclass-first stance; Chapter 12 covers when classes are right.


**Q3.** Suppose you are a senior engineer onboarding a junior who is coming from Java. Write a 200-word "Pythonic mindset" briefing that walks them through the three biggest mental adjustments they need to make. The briefing should not begin with "First..." or "Welcome to Python."


**Answer:**


The biggest adjustment is letting go of class-heavy design. In Java, the unit of work is the class. In Python, the unit of work is the function or module. Classes exist, and we use them when we have per-instance state or when a framework expects one, but defaulting to a class for code that is fundamentally a transformation of input to output is over-engineering. When you start a new module, ask yourself: *does this thing have state that persists across calls?* If no, write functions. The Pythonic eye reads a class with no per-instance state as a sign that the author has not yet absorbed Python's grain.


The second adjustment is trusting duck typing. Java taught you to check `instanceof` and to declare interfaces. Python expects you to call the method and trust the call to fail informatively if the object does not support it. Static type hints are encouraged at boundaries, but inside a module, leaning on isinstance checks is a sign you are still thinking in Java. The cost of this trust is occasional `AttributeError`; the benefit is code that composes effortlessly across types you did not have to enumerate up front.


The third adjustment is preferring sequences and dicts over custom container classes. Java's `ArrayList&#x3C;UserRecord>` becomes Python's `list[UserRecord]`. A `Map&#x3C;String, Score>` becomes `dict[str, Score]`. A specialized `UserCollection` class with `add`, `remove`, `find` methods is, in nine cases out of ten, a worse version of `dict`. The standard collections are powerful, well-optimized, and idiomatic; trust them.


**Q4.** *Dialogue exercise.* Two engineers review a cache-then-fetch path. Engineer A wrote `if user_id in cache: user = cache[user_id]; else: user = fetch_and_cache()`. Engineer B argues for the EAFP rewrite using `try: user = cache[user_id]; except KeyError: user = fetch_and_cache()`. Write the 250-word dialogue that resolves which is correct *for this code*, surfacing the contextual factor that actually decides (it's not "EAFP is always more Pythonic"). End with a one-line recommendation.


**Answer (model exemplar):**


A: "Two dict lookups vs one is marginal — both are O(1)."


B: "True. The real difference is which path is conceptually *normal*. If 95% of lookups hit the cache, my version says 'normal: cache hit; rare: cache miss falls into except.' Your version says 'always check, then act,' which reads as paranoid."


A: "Fair, but KeyError *suggests* an error. A cache miss isn't an error."


B: "Python doesn't model exceptions as errors — they're cheap control flow. `StopIteration` ends every `for` loop. Don't bring Java's stack-trace-expensive intuition."


A: "OK, but what if some cache entries legitimately store `None` to mean 'we already checked the DB and there was no record'? My form distinguishes 'not in cache' (key absent) from 'in cache as None' (key present, value None). Yours conflates both via the KeyError fallthrough."


B: "Now we're not arguing style — we're arguing semantics. If `None` is a meaningful cached value, you're right: present-but-None and absent are different states, and EAFP on `cache[k]` collapses them."


**Recommendation:** context decides. EAFP wins when the exception cleanly maps to one meaning *and* the success path dominates. LBYL wins when the absence-vs-None-value distinction is part of the design. The lesson: "Pythonic" doesn't mean "always one form" — it means match the form to the semantic the code expresses.


---


## Chapter Summary


We read the Zen of Python without flinching, naming both what it gets right and where the language itself violates its own aphorisms. We learned EAFP and LBYL as named styles, with the Pythonic preference for EAFP and the specific cases where LBYL still earns its keep. We saw duck typing as the design choice that ties EAFP to the rest of the language. We walked through a catalog of common anti-patterns and the small Pythonic moves that resolve each.


We met Wen Park, the OSS contributor whose voice will recur throughout the book as the conscience of "is this Pythonic?" We named Thread C lie #6, over-engineered abstractions, and saw why LLMs in 2026 still produce factory classes for things that should be functions. We worked through a real refactor that collapses fifty lines of un-Pythonic Java-style code into twelve lines of idiomatic Python plus, in the most Pythonic version, the recognition that the right answer is to use Pydantic v2 and let the library do the work.


We are now equipped with both the data model (Chapter 2) and the philosophy (Chapter 3) that Python rests on. Chapter 4 begins the core-language tour with the built-in types: numbers, strings, bytes, and the small everyday parts of Python that almost every program touches.

© Socratopia — socratopia.app← PreviousThe Python Mental Model, Everything Is an ObjectNext →Numbers, Strings, Bytes, and the Built-in Types•*We collapsed fifty lines of Java-style validator into twelve lines of idiomatic Python with Aiyana, met Wen Park as the voice of Pythonic, and named Thread C lie six. Chapter 4 starts the built-ins tour — keep going together?

Download FreeSocratopia · No reading required · No language barrier