# Chapter 2: The Python Mental Model, Everything Is an Object


There is a single sentence that explains more about Python than any other sentence anyone has ever written about Python, and it is this:


> In Python, everything is an object, and variables are not boxes; they are names bound to objects.


You will see this sentence, in some form, in every serious Python book ever written. We are not going to be different. We are, however, going to be specific about what the sentence means, because the difference between *having read it* and *actually believing it in your bones* is the difference between someone who debugs Python comfortably and someone who is permanently confused about why the program did what it did.


This chapter takes that sentence apart. We will see what an object is in Python's particular sense, what it means for everything to be one, what a name actually is (it is not what your previous programming language called a "variable"), and how the machinery of identity, mutability, and reference plays out in the kinds of code people write daily in 2026. We will meet `id()`, `is`, and `==` and learn when each of them is the right tool. We will hit the small-integer cache, which is the first piece of Python weirdness most beginners stub their toes on. We will see the garbage collector at a level deep enough to be useful and not deep enough to be tedious. We will introduce `__slots__`, which is the optimization that saves you when you have ten million instances. And we will set up Thread C's lie #5, the family of subtle scope and identity bugs that LLMs occasionally still emit.


David Beazley, the author of *Python Essential Reference* and the speaker of many wonderful PyCon talks, has a particular mode he uses when teaching Python. He starts with something normal-looking, then asks "what do you think this does?", then runs it, then laughs at the result, then explains why the result is exactly what should have happened, given Python's design. We are going to be in that mode for most of this chapter. Python's data model is full of small surprises that turn into deep insights once you understand them.


## 2.1 What "Object" Means in Python


In some languages, "object" is a special category. In Java, you have primitive types (`int`, `double`, `boolean`) and you have objects, and the two behave differently. In C, "object" is barely a term of art; you have memory and you have what you do with it. In Lisp, everything is a cons cell or an atom and the language thinks in those terms.


In Python, there is no primitive type, and there is no special category. The integer `5` is an object. The string `"hello"` is an object. The function you just defined is an object. The class `int` itself is an object. The module `os` is an object. The boolean `True` is an object. The value `None` is an object. The exception you just caught is an object. Even the *type* of an object is an object, and that type has its own type, and at the top of the hierarchy sits `type` itself, which is its own type. There is no bottom. There is no escape hatch. Everything is an object, and the language enforces this with no exceptions.


What does "object" mean here? Three things, packaged together.


**An object has an identity.** Every object in Python lives at some location in memory, and the integer that names that location is called the object's *identity*. You can ask for it with the built-in `id()`. The identity is unique per object for the object's entire lifetime; two simultaneously-living objects cannot have the same `id()`. (Once an object has been garbage-collected, its `id()` can be reused by a later object. This will matter exactly once in your career, on a very strange day.)


```
>>> x = 1000
>>> id(x)
4376891568
```


The specific number is meaningless; it depends on your Python process. What matters is that there is one. Every object has one. The question "are these two names referring to the same object?" is answered by comparing `id()` values, or equivalently by using the `is` operator.


**An object has a type.** Every object knows what it is. `type(5)` is `int`. `type("hello")` is `str`. `type([1,2,3])` is `list`. The type determines what the object can do: what methods are available on it, how arithmetic works on it, how it converts to string, how it hashes, whether it can be a key in a dictionary.


The type is itself an object. `type(int)` is `type`. The class `int` is an object whose type is `type`, and the class `type` is an object whose type is itself. This sounds recursive and is; it is the kind of thing that delights category theorists and irritates people who want a clean hierarchy. In practice it almost never matters in day-to-day Python; in metaclass programming it matters a great deal, and we deliberately defer that topic to Ramalho's *Fluent Python*.


**An object has a value.** This is the contents: the bytes of the string, the digits of the integer, the elements of the list. For some objects (integers, strings, tuples) the value is fixed once the object is created. For other objects (lists, dictionaries, sets, instances of most user classes) the value can change over the object's lifetime. We will return to this distinction in §2.3.


So an object is the triple (identity, type, value). That triple is the unit Python's runtime works in. Every expression in Python evaluates to an object. Every name in Python is bound to an object. Every function returns an object. Every operator dispatches based on the types of its operand objects. Once you internalize this, large pieces of Python that previously seemed mysterious will become predictable.


## 2.2 Names Are Not Boxes


Now the other half of the sentence. *Variables are not boxes; they are names bound to objects.*


In C, you can think of a variable as a labeled box. The box `x` lives at some fixed memory address. When you write `x = 5`, you put the bits of the integer 5 into the box. When you write `y = x`, you copy the bits out of the `x` box into the `y` box. The two boxes now hold equal but separate values; mutating one does not affect the other.


This is not how Python works. In Python, when you write `x = 5`, you are *not* putting the bits of 5 anywhere. You are creating an integer object whose value is 5 (or grabbing a pre-existing one; see §2.5), and you are creating a *binding* in the current namespace between the name `x` and that integer object. The name and the object are different things.


When you then write `y = x`, you are not copying anything. You are creating a *second binding*, in the same namespace, from the name `y` to the *same* integer object. The integer object is not duplicated. It is referred to twice.


```
>>> x = 5
>>> y = x
>>> id(x), id(y)
(4302128144, 4302128144)
>>> x is y
True
```


The two names point at the same object. If you now write `x = 6`, you are not modifying the integer 5; you are *rebinding* the name `x` to a different object, the integer 6. The integer 5 is still around (it has a reference count of 1, held by `y`), and `y` still points at it.


```
>>> x = 6
>>> x, y
(6, 5)
>>> id(x), id(y)
(4302128176, 4302128144)
```


For integers, this distinction is somewhat invisible. Integers in Python are immutable: there is no operation that *modifies* an integer in place. So whether you think of `x = x + 1` as "increment the box at x" or "rebind the name x to a new integer object," the observable behavior is identical. Many beginners get away with the box model for years on integer-only code.


The moment the model breaks is when you have an object that *can* be mutated.


```
>>> a = [1, 2, 3]
>>> b = a
>>> b.append(4)
>>> a
[1, 2, 3, 4]
```


In the box model, this is incomprehensible. We never assigned to `a`, so how did `a` change? In the bindings-to-objects model, this is the inevitable consequence of how names work: `a` and `b` are two names bound to the same list object, and `.append(4)` mutated *the list object*, which both names continue to refer to.


This is *the* foundational fact about Python, and it is the source of more bugs and confusions than any other single fact in the language. Get the model right and you will debug Python in a fraction of the time you would otherwise spend.


### Definition: Binding


In Python, a *binding* is an association between a name and an object, established by the assignment statement or by similar operations (function-parameter binding, `for` loop iteration variables, comprehension targets, `import` statements, class and function definitions).


In plain language, this means: when you write `x = 5`, you are not creating a "variable x with value 5." You are creating an association in the current scope's name table: the name "x" now points at the integer object 5. Reassignment changes the association. Deleting the name with `del x` removes the association, leaving the object alone (it may or may not get garbage-collected, depending on whether other bindings still refer to it).


### Definition: Mutation


*Mutation* is a change to the value of an existing object, performed in place, without creating a new object. Operations that mutate an object include `list.append`, `dict.__setitem__` (i.e., `d[k] = v`), `set.add`, `object.attribute = value` (for an instance), and the `+=` augmented assignment when applied to a mutable type.


Mutation differs from rebinding: rebinding changes which object a name refers to; mutation changes the object itself. Several names can be bound to one object, and mutation is visible to all of them; rebinding affects only the rebound name.


## 2.3 Mutable and Immutable


The single most important property of an object, for the purposes of writing Python that does not surprise you, is whether the object is *mutable*. The built-in immutable types are: `int`, `float`, `complex`, `bool`, `str`, `bytes`, `tuple`, `frozenset`, and `None`. The built-in mutable types are: `list`, `dict`, `set`, `bytearray`, and most user-defined classes (unless deliberately frozen).


For immutable objects, the question "did anyone change this?" has an easy answer: no, nobody did, because nobody can. The integer 5 is the integer 5 forever. The string `"hello"` cannot have its characters changed. The tuple `(1, 2, 3)` cannot have its elements replaced. Any operation that *appears* to modify an immutable object actually produces a new object.


```
>>> s = "hello"
>>> id(s)
4302256432
>>> s = s.upper()
>>> s
'HELLO'
>>> id(s)
4302257328
```


`s.upper()` did not modify the string `"hello"`; it returned a new string `"HELLO"`. The name `s` was then rebound to the new string. The original `"hello"` is still around (briefly; it has no references and will be garbage-collected) but unchanged.


This is why immutable objects are *safe to share*: if you pass an immutable object to a function, the function cannot modify it from underneath you. If you store an immutable object as a default value, repeated calls cannot accumulate state in it. If you use an immutable object as a dictionary key, its hash will never change. The immutability gives you a guarantee that ripples through your code.


For mutable objects, none of these guarantees hold. Passing a mutable object to a function gives the function the ability to mutate your object. Storing a mutable object as a default value is a famous trap (see §2.4). Using a mutable object as a dictionary key is forbidden by Python because the hash would change.


Once you internalize the mutable/immutable distinction, large categories of Python bugs become predictable rather than mysterious. Most of the time, when you write a function that "modifies its argument," you have either chosen a deliberate design (the function is supposed to mutate) or you have made a mistake (you intended a pure transformation but you mutated). The mistake is the more common case, and the fix is usually to copy the input before modifying it, or to return a new object rather than mutating.


### Common Misconception


Many programmers, especially those coming from C or Java, believe that "passing an object to a function" copies the object. It does not. Function-parameter binding is *exactly* the same as any other binding: it creates a name (the parameter) bound to the same object the caller passed. The function and the caller now refer to the *one* object. If the object is mutable and the function mutates it, the caller will see the mutation.


This is sometimes called "pass-by-object-reference" or "pass-by-assignment." The Python community has argued about the right name for it for thirty years. The name does not matter; the behavior does.


```
def add_item(items, new_item):
    items.append(new_item)
    # we just mutated the caller's list

shopping = ["bread", "milk"]
add_item(shopping, "eggs")
shopping  # ["bread", "milk", "eggs"]
```


The caller's list was mutated. If you wanted a function that returned a new list without touching the caller's, you would write:


```
def with_item(items, new_item):
    return items + [new_item]   # new list

shopping = ["bread", "milk"]
shopping2 = with_item(shopping, "eggs")
shopping   # ["bread", "milk"]
shopping2  # ["bread", "milk", "eggs"]
```


The function `with_item` returns a *new* list, leaving the caller's list untouched. Which style is appropriate depends on what you are doing; the point is that *the choice is yours* and you must be deliberate about it.


## 2.4 The Mutable-Default Trap


The most famous beginner-bug in Python is what happens when you use a mutable object as a default function-argument value:


```
def append_to(value, items=[]):
    items.append(value)
    return items
```


This *looks* like it should create a fresh empty list each time the function is called without an explicit `items` argument. It does not. The default value is evaluated once, *at function definition time*, and the same list object is reused as the default for every call.


```
>>> append_to(1)
[1]
>>> append_to(2)
[1, 2]
>>> append_to(3)
[1, 2, 3]
```


This is rarely what the author intended. The fix is to use `None` as the sentinel default and create the list inside the function:


```
def append_to(value, items=None):
    if items is None:
        items = []
    items.append(value)
    return items
```


Now each call without an explicit `items` gets its own fresh list.


Why does Python work this way? Because default values are stored on the function object itself, not on each call. The function object holds a reference to the list, and the list is mutable; mutating it is visible across calls. This is consistent with the rest of the language's behavior (`__defaults__` is a tuple on the function object that you can inspect with `f.__defaults__`), but it bites every programmer once.


The pattern's frequency in human-written legacy code, and the fact that LLMs trained on that legacy code have absorbed it, makes this *Thread C lie #5*: a subtle scope-and-identity bug that AI tools still occasionally emit when imitating older idioms. By the late 2024 frontier models, the pattern was much less common in fresh generations, but it persists in code that imitates pre-2020 style. Chapter 27 includes it on the review checklist.


### Definition: Sentinel Value


A *sentinel* is a distinguished value used to indicate "no real value was provided" or "this is a special case." In Python, `None` is the conventional sentinel for "argument was omitted" when the natural default would be a mutable object. Sometimes a unique object is created locally for cases where `None` is itself a valid value:


```
_MISSING = object()

def get(key, default=_MISSING):
    if key in self._store:
        return self._store[key]
    if default is _MISSING:
        raise KeyError(key)
    return default
```


Here `None` is a valid default that the caller might genuinely want, so we cannot use `None` to mean "no default given." The unique `_MISSING` object solves the problem: it cannot have been passed by the caller because nothing else has a reference to it.


## 2.5 The Small-Integer Cache, and Why `is` Is Treacherous


Now to one of Python's small surprises. Consider:


```
>>> a = 5
>>> b = 5
>>> a is b
True
>>> a = 1000
>>> b = 1000
>>> a is b
False
```


The two integers 5 are the same object. The two integers 1000 are not. Why?


CPython, for performance reasons, pre-allocates a fixed set of small integer objects when the interpreter starts: every integer from -5 through 256 (inclusive). These are the integers most commonly used in real programs (loop counters, small constants, list indices). Caching them saves a small amount of memory and time, because the interpreter does not have to allocate a fresh object for each use.


When you write `a = 5`, Python looks up the cached integer object for 5 and binds `a` to it. When you write `b = 5`, the same cached object is used. So `a is b` is `True`, because they really do refer to one object.


When you write `a = 1000` and then `b = 1000`, the integer 1000 is not in the small-integer cache. Python allocates two separate integer objects. The values are equal (1000 == 1000), but the objects are distinct (a is not b).


Two morals.


**First**, this is exactly why you should use `==` to compare values and `is` only to compare identity. `==` asks "do these objects have equal value?" `is` asks "are these the same object?" For value comparisons, *always* use `==`, even when comparing to small integers. The fact that `a is b` happens to work for small integers is an implementation detail that will betray you the moment you compare with 257.


```
>>> if x == 5:    # correct
>>> if x is 5:    # wrong, even though it happens to work for small ints
```


In Python 3.8+, the interpreter warns about `is` comparisons with literal numbers (you will see a `SyntaxWarning` about it), which is one of the language's small acts of paternalism that nearly every programmer should welcome.


**Second**, the rule of thumb is: use `is` for `None`, `True`, `False`, and `NotImplemented`. Those are singletons; there is only ever one of each in a running interpreter, and `is` is the natural test. Everywhere else, use `==`.


```
if x is None:       # correct
if x == None:       # works but un-Pythonic; lint will complain
if data is True:    # correct if you really mean "the object True", not "truthy"
if data:            # correct if you mean "truthy"
```


The `data is True` case is subtle. `if data is True:` is true only if `data` is exactly the singleton `True`. `if data:` is true if `data` is any truthy value (a non-empty string, a non-zero number, a non-empty list, etc.). They are different tests for different purposes. New programmers sometimes use `is True` thinking it is "more strict than `==`," and accidentally exclude valid truthy values. Use `if data:` unless you really do mean "the literal singleton True."


## 2.6 String Interning


A similar but distinct caching mechanism applies to strings. CPython "interns" certain strings, meaning it stores them in a global table and reuses the same object for identical strings. The exact set of strings that get interned is an implementation detail and varies across versions. Generally:


- Short strings that look like Python identifiers (letters, digits, underscore, starting with a letter or underscore) are interned automatically.
- String literals that appear in your source code are typically interned by the bytecode compiler.
- Strings created at runtime (e.g., concatenated, sliced, decoded from bytes) are typically *not* interned.


```
>>> a = "hello"
>>> b = "hello"
>>> a is b
True
>>> c = "".join(["h", "e", "l", "l", "o"])
>>> c == a
True
>>> c is a    # implementation-dependent; usually False
False
```


The lesson is the same as for integers: do not use `is` to compare strings for equality. Use `==`. The fact that `is` happens to work for literals does not generalize to constructed strings.


If you ever need to force interning (for example, to make subsequent equality comparisons cheaper by allowing pointer-equality short-circuits), `sys.intern(s)` returns the interned form of `s`. This is occasionally useful in performance-sensitive code dealing with many small repeated strings, but it is almost never necessary in normal application code.


## 2.7 Identity, Equality, and the Hash Contract


We have established that `is` is identity and `==` is value equality. There is a third operation we have not yet named: `hash()`. The three are related by a *contract* that Python objects must respect:


> If `a == b`, then `hash(a) == hash(b)`.


The contract goes one way only. If two objects compare equal, their hashes must be equal. Two objects may have equal hashes without being equal (this is "hash collision," and the hash table handles it). But equal objects must hash to the same value, because the dictionary and set implementations rely on that fact: to find an entry, they hash the key, look up the bucket, then walk the bucket comparing with `==`. If `hash` says "this is the bucket" and `==` then says "no, this isn't equal," the dictionary's bucket-walk works correctly. If two equal keys had different hashes, they would land in different buckets and the dictionary would mis-store them.


For built-in types, the contract is maintained automatically. For user-defined classes, you have to maintain it yourself when you override `__eq__`. Specifically: if you override `__eq__` and you want your class to be hashable (usable as a dict key or set element), you *must also* override `__hash__`. If you override `__eq__` and do not override `__hash__`, Python automatically sets `__hash__` to `None`, making instances of your class unhashable. This is the language quietly enforcing the contract: if you redefined equality, the inherited hash is no longer guaranteed to be consistent, so you must explicitly redefine the hash (or accept unhashability).


```
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __eq__(self, other):
        if not isinstance(other, Point):
            return NotImplemented
        return self.x == other.x and self.y == other.y

    def __hash__(self):
        return hash((self.x, self.y))
```


The `__hash__` here uses the hash of the tuple of the components, which is a safe and common idiom: tuples are hashable iff their elements are, and the tuple's hash is computed in a way that distributes well.


If you make a class mutable and override `__eq__`, you usually *do not* want to make it hashable: a mutable object whose hash depends on its state would silently break any dictionary or set containing it, the moment you mutated it. So mutable-and-equal classes typically leave `__hash__` set to `None`, making them unhashable. Dataclasses follow this rule automatically: `@dataclass(frozen=True)` is hashable by default; `@dataclass` (unfrozen) is not.


We will return to dataclasses in Chapter 7. For now the rule of thumb: *override `__eq__` and `__hash__` together, or override neither*. The asymmetric case is almost always a bug.


## 2.8 Copying: `copy` vs `deepcopy`


The bindings-to-objects model raises a constant practical question: when you want a "copy" of a complex object, what kind of copy do you want?


Two kinds of copy are commonly meaningful. A *shallow copy* creates a new container with the same elements as the original; the elements themselves are not copied. A *deep copy* recursively copies everything reachable, producing a new tree of objects with no shared structure.


```
import copy

original = [[1, 2], [3, 4]]
shallow = copy.copy(original)        # new outer list, same inner lists
deep    = copy.deepcopy(original)    # new outer list, new inner lists

shallow[0].append(99)
original   # [[1, 2, 99], [3, 4]]  # inner list was mutated; original sees it
deep[0].append(99)
original   # [[1, 2, 99], [3, 4]]  # deep copy's inner lists were separate
```


For the vast majority of data structures you work with, shallow is what you want. When the data structure contains nested mutable objects that you also need to be independent, deep is right. Deep copies are expensive (they walk the entire object graph) and can be wrong (they will copy file handles, sockets, threads, anything reachable). Use them deliberately, not reflexively.


Several common idioms produce shallow copies without invoking `copy`:


- `list.copy()` or `list(my_list)` or `my_list[:]`
- `dict.copy()` or `dict(my_dict)` or `{**my_dict}`
- `set.copy()` or `set(my_set)` or `{*my_set}`


These are equivalent in their results to `copy.copy(...)` for those types, and many practitioners prefer them for the readability of the type-specific construct.


A subtle case: copying objects that hold references to other objects. If you copy a list of dicts, the dicts are shared between the original and the copy:


```
people = [{"name": "Ada"}, {"name": "Linus"}]
people_copy = people[:]
people_copy[0]["name"] = "Grace"
people[0]["name"]   # "Grace"  # the dict was shared
```


This is *exactly correct behavior* for a shallow copy. Whether it is what you want depends on the situation. If you intended to be able to modify the dicts in `people_copy` without affecting `people`, you need `copy.deepcopy(people)` instead.


## 2.9 The Garbage Collector


Python objects do not live forever. The interpreter reclaims them when nothing refers to them. The mechanism that does the reclaiming is the garbage collector, and Python's garbage collector has two parts.


**Reference counting.** Every Python object has an associated integer count of how many references currently point at it. When you assign a name to an object, the count goes up. When a name is rebound, deleted, or goes out of scope, the count goes down. When the count hits zero, the object's memory is freed and its `__del__` method (if any) is called.


```
import sys
x = [1, 2, 3]
sys.getrefcount(x)   # 2: x itself, plus the argument to getrefcount
```


(`sys.getrefcount` always reports one more than you might expect, because the act of passing the argument adds a reference.)


Reference counting is fast (the bookkeeping is constant-time per assignment) and *deterministic*: the moment an object's refcount hits zero, it is freed. This is a major contrast with Java's GC, which can defer collection indefinitely. Many Python idioms rely on this determinism. The `with` statement (Chapter 10) uses it. The pattern of opening a file without a `with` block and relying on the file to close when the function returns relies on it. The pattern fails on PyPy and other Python implementations whose GC is not refcount-based, which is why the `with` statement is the recommended idiom rather than this pattern.


**Cycle collector.** Reference counting cannot reclaim objects that participate in reference cycles. If `a` references `b` and `b` references `a`, and nothing outside the cycle references either, both refcounts are 1 and neither will go to zero. The cycle is unreachable but undetected. To handle this, CPython runs a periodic *generational* cycle collector that finds and frees unreachable cycles. You can interact with it via `gc` (e.g., `gc.collect()` to force a cycle collection).


In normal application code, you do not need to think about the cycle collector. It does its job. The two situations where you should be aware of it: when you write classes that participate in cycles intentionally (e.g., a doubly-linked list, a tree with parent pointers), and when you measure memory and notice that some objects are not being freed when you expect (you may have an accidental cycle).


In long-running processes (web servers, ML training scripts), reference cycles can leak memory subtly over hours or days. The fix is usually a `gc.collect()` between work units, or breaking the cycle by replacing one of the back-pointers with a `weakref`.


### Definition: Weak Reference


A *weak reference* is a reference to an object that does not contribute to the reference count. Created with `weakref.ref(obj)` or `weakref.proxy(obj)`, weak references let one object refer to another without preventing the referent from being garbage-collected. The standard library has `weakref.WeakValueDictionary`, `weakref.WeakSet`, and similar utilities for caches that should not hold their entries alive.


Weak references are an advanced tool and most programs do not need them. They are the right answer when you want a cache that releases its entries as soon as the rest of the program stops using them, or when you want to break a cycle without restructuring the data.


## 2.10 The `__slots__` Optimization


By default, every Python instance carries a dictionary (`__dict__`) that stores its attributes. The dictionary is flexible (you can add attributes to instances at runtime, you can introspect them with `vars()`, you can dynamically iterate over them) but it has overhead: at least 100 bytes per instance just for the dictionary.


For most code, the overhead is invisible. If you have 1,000 instances, the dictionary cost is 100 KB; nobody notices.


If you have 10 million instances of a class (a particle simulation, a graph with millions of nodes, an in-memory cache of small records), the overhead matters. The fix is `__slots__`:


```
class Particle:
    __slots__ = ("x", "y", "vx", "vy", "mass")

    def __init__(self, x, y, vx, vy, mass):
        self.x = x
        self.y = y
        self.vx = vx
        self.vy = vy
        self.mass = mass
```


`__slots__` tells Python: this class has exactly these attributes, nothing else. The interpreter allocates a fixed-size record for each instance, with one slot per declared attribute, and skips the per-instance dictionary entirely. The savings are typically 4x to 10x on memory, plus some speed improvement on attribute access.


The cost of `__slots__`: instances cannot have attributes added at runtime. If you write `p = Particle(...)` and then `p.color = "red"`, you get an `AttributeError`. For most classes this is a *feature*, not a bug; it catches typos. For classes that need flexible attribute sets (rare in production code), `__slots__` is the wrong tool.


`__slots__` interacts in subtle ways with inheritance, with `pickle`, and with dataclasses. In modern code, `@dataclass(slots=True)` (3.10+) is the cleanest way to get both the dataclass conveniences and the `__slots__` optimization in one declaration. Use it when memory or attribute-access speed matters and you have many instances. Skip it otherwise; premature use of `__slots__` is a small ceremony tax for no payoff.


## 2.11 The Mental Model in Action: Reading Code Confidently


Let us apply the mental model to a piece of real-feeling code. Aiyana, our second protagonist, is working at Beacon Health AI on the clinical-notes pipeline. A junior engineer on her team submits the following pull request and asks her to review it:


```
def deduplicate_records(records, seen=set()):
    out = []
    for r in records:
        key = (r.patient_id, r.timestamp)
        if key not in seen:
            seen.add(key)
            out.append(r)
    return out
```


The intent is clear: take a list of records and return a list with duplicates removed by `(patient_id, timestamp)`.


Aiyana reads it. She notices the `seen=set()` default argument. She also notices that the function accumulates state across calls: if a caller invokes `deduplicate_records` twice, the second call's `seen` set already contains the first call's keys, so records that would be considered fresh are silently dropped.


This is the mutable-default trap (§2.4) on a set instead of a list, and the impact is more severe than the list version because the function is *supposed* to be doing deduplication; the bug silently produces empty output if a later call's records happened to be a subset of an earlier call's records. The behavior would survive a unit test in isolation and fail in a long-running batch job.


She leaves a review comment:


> *seen=set() is evaluated once at function definition. The same set is reused across calls. If we call this function repeatedly on overlapping record batches, the second call will silently drop records that appeared in the first. Use seen=None and create the set inside the function:*


>
> ```
> def deduplicate_records(records, seen=None):
>     if seen is None:
>         seen = set()
>     ...
> ```


The junior engineer fixes it, adds a test that calls the function twice with overlapping data, and the PR merges.


This is the kind of bug you catch only if the mental model is correct. The box model would make `seen=set()` look like "each call gets a fresh empty set," and the bug would not be visible. The bindings-to-objects model makes the trap visible from a single glance.


## 2.12 AI Collaboration Sidebar: Morning Checklist Before Merging AI-Generated Mutability Code


LLMs in 2026 write Python that is correct most of the time and subtly wrong some of the time. The "subtly wrong" cases concentrate around the mental-model issues this chapter covers. Here is a five-item morning checklist Aiyana actually uses before merging code that Claude or Cursor generated for her, when the code involves any of: function defaults, mutation, copying, equality, or identity.


**1. Mutable defaults.** Scan every function signature. If you see `=[]`, `={}`, `=set()`, or any mutable-looking expression, replace it with `=None` and initialize inside the body. The frontier 2026 models emit this less often than they used to, but they still emit it occasionally when imitating older code or completing a partial function. Cost of the fix: one line. Cost of letting it through: a debugging session at 11 p.m.


**2. `is` vs `==` on values.** Search the diff for `is` and check every use. The legitimate uses are `is None`, `is True`, `is False`, `is NotImplemented`, `is &#x3C;some_sentinel>`. Anything else is suspect. LLMs occasionally produce `if x is 0:` or `if x is "foo":` when the model has seen the patterns work for small ints and short strings; the codepath is fragile and you should not let it through.


**3. Mutation visible to callers.** For every function that takes a mutable argument (a list, dict, set, dataclass), ask: does this function intend to mutate that argument? If yes, the function's name or docstring should make that crystal clear. If no, the function should copy the input before doing any modification, or return a new object. LLMs sometimes mutate inputs implicitly, hidden inside a helper that the surface code does not telegraph.


**4. Shallow vs deep copy decisions.** If the code uses `.copy()`, `list(...)`, `dict(...)`, or `[:]`, ask: is shallow enough? If the contained values are immutable (numbers, strings, tuples of immutables), yes. If the contained values are mutable (dicts of dicts, lists of lists), depending on the use case, you may need `copy.deepcopy`. LLMs default to shallow without considering the contained types, and this is the right default *most* of the time, but worth a half-second check.


**5. Hashable mutable trap.** If the diff overrides `__eq__` on a class, search for the matching `__hash__`. Either both, or neither (and accept unhashability). If `__eq__` is overridden and `__hash__` is not, the class is silently unhashable, which usually surfaces as a confusing `TypeError: unhashable type` when someone tries to use it as a dict key. Conversely, if both are overridden and the class is mutable, instances stored in dicts will break the moment they are mutated. The fix is usually `@dataclass(frozen=True)` or a deliberate "this is mutable and equal but not hashable" choice.


Five checks. None takes more than 30 seconds. Together they catch the vast majority of mutability-related bugs in AI-generated Python, and they are the kind of thing the reviewer should do quickly, without ceremony, because they are mechanical and consistent.


This is the rhythm of AI-collaborative coding in 2026: ask the model to write the code, read the diff with a small set of patterns in mind, fix what is wrong, and ship. The skill is not in the prompt; the skill is in the read.


## 2.13 Thread C Lie #5: Subtle Scope and Identity Bugs


We are now in a position to name the first of the six lies AI tells about Python.


> **Lie #5 (scope and identity).** LLMs occasionally emit code that conflates rebinding with mutation, treats `is` as if it were `==`, uses mutable defaults to mean "fresh each call," or assumes that function-parameter binding copies the argument. The pattern is most common when the model is imitating older idioms or completing partial code whose context biased it toward older style.


Concrete examples we have already seen in this chapter:


- The mutable-default trap on `items=[]`
- Using `is` to compare integer or string values
- The `deduplicate_records` case Aiyana caught


Another classic: the late-binding closure. In a `for` loop that creates closures, the closures all share the loop variable's binding, not its value at iteration time:


```
funcs = [lambda: i for i in range(3)]
[f() for f in funcs]
# [2, 2, 2]   &#x3C;-- not [0, 1, 2]!
```


Every lambda closes over the same `i`, which after the loop equals 2. The fix is to bind the current value as a default argument:


```
funcs = [lambda i=i: i for i in range(3)]
[f() for f in funcs]
# [0, 1, 2]
```


(The `i=i` reads strangely, and it is. It binds the lambda's parameter `i` to the value of the outer `i` *at definition time*, capturing it. This is the canonical Pythonic fix; we discuss it in depth in Chapter 10 when we cover closures formally.)


LLMs sometimes generate the broken version when asked to "create a list of functions, each returning a different number," especially in code that is otherwise loop-heavy. The bug does not show up until you actually call the functions; the loop itself runs without error. Catching it in review is straightforward once you know to look for it.


By Chapter 30, the reader will have internalized all six lies. Lie #5 is the most pure-language one. The others (hallucinated APIs, version drift, concurrency confusion, label-vs-position, over-engineered abstractions) come from different parts of Python's surface area. This is the foundation.


## 2.14 Beazley's Closing Insight


David Beazley likes to say that Python's data model is one of the most carefully designed parts of the language, hiding under one of its plainest surfaces. The fact that everything is an object, that names bind to objects, that immutability is a real property with real consequences, that identity and equality and hashing form a coherent contract, is what lets Python be both flexible enough to feel like a scripting language and rigorous enough to be the substrate of large production systems.


The plain surface fools people. The `x = 5` looks like an assignment in any imperative language; the difference between Python's `x = 5` and C's `x = 5` is invisible to a beginner. The depth only reveals itself when the beginner runs into the cases where Python differs: the mutable-default trap, the small-int cache, the list-shared-by-reference bug. These cases are not Python being bad. They are Python being consistent with the rules we have just laid out, and once you know the rules, they become predictable rather than mysterious.


The shift from "Python is mysterious" to "Python is consistent" is the most valuable thing the second chapter of a Python book can do for a reader, and we hope you can feel it taking hold.


## 2.X Exercises


### Concept Check


**Q1.** Consider:


```
a = [1, 2, 3]
b = a
c = a[:]
b.append(4)
c.append(5)
print(a, b, c)
```


What does this print and why? Identify, for each line involving an assignment or method call, whether you are creating a binding, mutating an object, or both.


Hint
There is exactly one list object originally; the slice creates a second. Track which name points to which object after each line.


**Answer:** It prints `[1, 2, 3, 4] [1, 2, 3, 4] [1, 2, 3, 5]`.


Walking through each line:


1. `a = [1, 2, 3]` creates a list object `L1` and binds the name `a` to it. One object exists.
2. `b = a` creates a second binding: the name `b` now points at `L1`. Still one object, two names.
3. `c = a[:]` evaluates `a[:]`, which is a slice spanning the whole list, returning a new list object `L2` with the same elements. The name `c` is bound to `L2`. Two objects now (`L1` and `L2`).
4. `b.append(4)` mutates `L1` in place, appending 4. Because `a` and `b` both point at `L1`, both names see the mutation. `L2` (the one `c` points at) is unchanged.
5. `c.append(5)` mutates `L2` in place. `a` and `b` are unaffected.


So `a` and `b` are the same object and both display `[1, 2, 3, 4]`; `c` is a different object showing `[1, 2, 3, 5]`.


The lesson: assignment binds names to objects; slicing creates a new object; method calls like `.append` mutate the object the name points at; multiple names can share one object.


**Q2.** Why does the following print `True` on a typical CPython 3.13?


```
print((1, 2, 3) == (1, 2, 3))
print((1, 2, 3) is (1, 2, 3))
```


But this prints `False` for the second line?


```
a = (1, 2, 3)
b = list(a)
c = tuple(b)
print(a == c)
print(a is c)
```


Hint
The bytecode compiler interns certain literal tuples that appear in source code. Constructed tuples are not interned.


**Answer:** The first snippet: `(1, 2, 3) == (1, 2, 3)` is true because the tuples are equal by value. `(1, 2, 3) is (1, 2, 3)` is *often* true on modern CPython, because the bytecode compiler recognizes that the two tuple literals are equal and immutable and stores one shared constant object, reused for both expressions. Both expressions return references to the same compile-time tuple constant.


The second snippet: `tuple(b)` constructs a new tuple at runtime by iterating through `b`. CPython does not deduplicate runtime-constructed tuples against the compile-time constants pool. So `c` is a distinct tuple object with the same value as `a`. `a == c` is True (equal values). `a is c` is False (distinct objects).


The lesson is the same as for integers and strings: do not use `is` to compare values. Use `==`. The behavior of `is` on literal tuples is an interpreter optimization that does not generalize.


**Q3.** Here is a function:


```
def safe_extend(base, extras=()):
    return base + list(extras)
```


Why is `extras=()` an acceptable default here, when `extras=[]` would have been the canonical no-no?


Hint
Recall the mutable-default trap and why it happens.


**Answer:** `()` is an empty tuple, which is immutable. The mutable-default trap requires two ingredients: the default value is evaluated once at function definition, and the default value can be mutated. With an immutable default, the trap is impossible: even if the function received the default and tried to mutate it (which would be a TypeError on a tuple anyway), there would be no persistent state to leak across calls.


In this specific function, `list(extras)` constructs a fresh list from the tuple each call, so the trap also could not occur even with a mutable default. But `extras=()` is *defensively immutable*: future modifications to the function body cannot accidentally introduce the trap. It is a small habit that pays off in robustness.


A subtle counter-argument: some readers find `extras=None` more conventional and slightly easier to read, since "did the caller pass anything?" is naturally tested by `is None`. Both styles are acceptable Python; `()` is fine for tuples of values you intend to iterate over (and is sometimes preferred in performance-sensitive code where you skip the None-check).


**Q4.** This code:


```
class Account:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def __eq__(self, other):
        if not isinstance(other, Account):
            return NotImplemented
        return self.owner == other.owner and self.balance == other.balance

a = Account("Ada", 100)
d = {a: "ledger entry"}
```


What happens on the last line, and why? What is the language trying to tell you?


Hint
The class overrides `__eq__` but not `__hash__`. What does Python do automatically in that case?


**Answer:** The last line raises `TypeError: unhashable type: 'Account'`. The reason: when you override `__eq__` on a class and do not also override `__hash__`, Python automatically sets `__hash__` to `None`, making the class unhashable.


Python is enforcing the hash contract (`a == b implies hash(a) == hash(b)`). The default `__hash__` inherited from `object` is identity-based: it hashes the object's `id()`. If you have redefined equality (now two distinct `Account` instances with the same owner and balance are equal), the inherited identity-based hash no longer satisfies the contract (two equal accounts would have different hashes). Rather than silently let you store such instances in dicts (where they would mis-key and produce confusing duplicates), Python disables hashing until you provide a `__hash__` consistent with your `__eq__`.


The fix is to provide `__hash__`:


```
def __hash__(self):
    return hash((self.owner, self.balance))
```


But there is a subtle further issue: the `Account` is *mutable* (you can change `self.balance`). If you make a mutable class hashable, you can mutate an instance while it is sitting in a dict, breaking the dict's invariants. So either (a) make the class frozen (`@dataclass(frozen=True)` or by discipline), or (b) accept that `Account` is unhashable and use, e.g., `account_id` as the dict key instead. The wrong answer is to make a mutable class hashable and pretend nothing will go wrong.


**Q5.** Consider:


```
import copy
data = {"users": [{"name": "Ada"}, {"name": "Linus"}]}
data2 = copy.copy(data)
data2["users"][0]["name"] = "Grace"
print(data["users"][0]["name"])
```


What does it print? What single change to the copy line would make it print "Ada" instead?


**Answer:** It prints `Grace`. The reason: `copy.copy(data)` is a shallow copy of the outer dict. The outer dict is duplicated (so `data2` and `data` are different dict objects), but the values inside are not duplicated. The list `data["users"]` and the list `data2["users"]` are the same list object, and the inner dicts within that list are also shared. Mutating `data2["users"][0]["name"]` mutates the inner dict, which `data` also references.


To make it print `"Ada"`, change `copy.copy(data)` to `copy.deepcopy(data)`. Deep copy recursively duplicates the entire object graph, so `data2["users"][0]` becomes a distinct dict from `data["users"][0]`. Mutating one does not affect the other.


**Q6.** Why does this raise `SyntaxWarning` (or similar) in modern Python?


```
if x is 0:
    ...
```


But this does not?


```
if x is None:
    ...
```


What is Python trying to tell you?


**Answer:** Modern Python (3.8+) issues a `SyntaxWarning` for `is`-comparisons against literal numbers, strings, and other non-singleton values. The warning is the language saying: *"You probably mean `==` here. The `is` operator tests object identity, which may not give the answer you expect for these types."*


`is None` does not warn because `None` is a singleton: there is exactly one `None` object in a running interpreter, and `is None` is the recommended, correct, idiomatic test. Same for `is True`, `is False`, `is NotImplemented`, `is Ellipsis`. Python is not paternalistic about idioms that are actually correct.


The warning is one of those small acts of language design that catches a beginner mistake at no cost. It does not change the behavior of the code (the comparison still runs), but it tells you to look at it again.


### Application Problems


**Q1.** You are reviewing a pull request. The diff includes this function:


```
def merge_configs(base, override={}):
    result = base.copy()
    result.update(override)
    return result
```


Identify (a) the bug, (b) the specific scenario in which it manifests, (c) the corrected version, (d) what specifically you'd ask Claude or Cursor to do if you wanted help fixing this without rewriting the whole function. Don't begin your answer with "First."


**Answer:**


**(a) The bug.** `override={}` is a mutable default argument. The same dict object is reused as the default for every call where `override` is not explicitly passed. While the body never mutates `override` directly in this case, the pattern is fragile: any future change to the function that mutates `override` (e.g., adding `override["merged_at"] = time.time()` for logging) silently accumulates state across calls. Even without the mutation, lint tools flag the pattern because it is a known footgun.


There is also a deeper, less obvious issue: `result = base.copy()` is a shallow copy. If `base` contains nested dicts and `override` overrides one of those nested keys, the nested dict from `base` is still shared between `result` and `base`. Mutating `result`'s nested dict mutates `base` too. For a configuration merge, this is usually not what you want.


**(b) Scenario.** Suppose a developer later adds an audit-log call inside `merge_configs`:


```
def merge_configs(base, override={}):
    override["merged_at"] = time.time()    # added later
    result = base.copy()
    result.update(override)
    return result
```


Now every call accumulates timestamps in the *same shared dict*. If the caller passes their own `override`, they unexpectedly find a `merged_at` key in their dict afterwards (because the function mutated it in place). If the caller relies on the default, the shared dict grows with every call's worth of timestamp keys (only the latest survives, but the dict is shared). The bug surfaces in confusing ways and is hard to attribute to the function.


**(c) Corrected version.**


```
import copy

def merge_configs(base, override=None):
    if override is None:
        override = {}
    result = copy.deepcopy(base) if any(isinstance(v, dict) for v in base.values()) else base.copy()
    result.update(override)
    return result
```


In practice, for a config-merge use case, simpler to just always deep-copy:


```
import copy

def merge_configs(base, override=None):
    if override is None:
        override = {}
    result = copy.deepcopy(base)
    result.update(override)
    return result
```


**(d) Asking Claude.** *"This function has a mutable-default-argument bug on `override={}`. Fix it using the conventional None-sentinel idiom. Also, it currently does a shallow copy of `base`; if the caller's `base` contains nested dicts and the override targets a top-level key whose value is a dict in `base`, we get unexpected aliasing. Convert to a deep copy. Do not change the function's signature or rename it."*


Then verify in the response: (i) `override=None` and explicit `if override is None: override = {}` inside; (ii) `copy.deepcopy(base)` rather than `base.copy()`; (iii) the function still returns `result`. A common mistake the model might make: it could "fix" by also wrapping `override` in a deepcopy at the top, which is correct but redundant for the use case described, since `result.update(override)` only reads `override`. Either solution is acceptable but worth understanding why each works.


**Q2.** You are writing a function that accepts a list of records (dicts) and a transformation function, and returns the transformed records *without modifying the input*. Write the function, then write a unit test that would catch the mistake of accidentally mutating the input list, and a separate test that would catch the mistake of accidentally mutating the individual dicts inside the list. The function should be Pythonic.


**Answer:**


```
import copy
from collections.abc import Callable, Iterable

def transform_records(
    records: list[dict],
    fn: Callable[[dict], dict],
) -> list[dict]:
    """Apply fn to each record, returning new records. Input is not modified."""
    return [fn(copy.deepcopy(r)) for r in records]
```


The use of `copy.deepcopy(r)` before passing to `fn` is defensive: even if `fn` mutates its input, the mutation is on a copy, and the caller's original records are safe. Whether this is the right default depends on the function's contract; a faster alternative is `[fn(dict(r)) for r in records]` (shallow copy), which works if the records do not contain nested mutable values. For maximum safety, deep copy.


A version that documents and enforces *non-mutation* clearly:


```
def transform_records(
    records: list[dict],
    fn: Callable[[dict], dict],
) -> list[dict]:
    """Apply fn to each record, returning new records. The input is not modified.

    `fn` should return a new dict; if it mutates its argument, the mutation
    is contained to the copy we pass in.
    """
    return [fn(copy.deepcopy(record)) for record in records]
```


Unit tests:


```
def test_input_list_not_mutated():
    records = [{"a": 1}, {"a": 2}]
    original_records = records[:]   # shallow copy of the outer list
    transform_records(records, lambda r: {"a": r["a"] * 10})
    assert records == original_records, "outer list was mutated"

def test_input_dicts_not_mutated():
    records = [{"a": 1, "extras": {"flag": True}}]
    original_extras_id = id(records[0]["extras"])
    original_flag = records[0]["extras"]["flag"]

    # A function that *would* mutate if not for the deep copy
    def evil(r):
        r["extras"]["flag"] = False
        return r

    transform_records(records, evil)
    # The original dicts must be unchanged
    assert records[0]["extras"]["flag"] is True
    # And id() proves the inner dict is the same object (it was never replaced)
    assert id(records[0]["extras"]) == original_extras_id
```


The first test catches mutation of the outer list (e.g., `records.pop()` or `records.append(...)` inside the function). The second test catches mutation of the inner dicts, which is exactly the case the deep copy is defending against. Together they cover the two layers of mutation that a shallow-copy implementation would let slip through.


**AI sub-question.** Ask Claude: *"Write a Python function that takes a list of dicts and a transformation function, applies the transformation, and returns a new list with the transformed dicts. The function must not mutate the input list or any of the dicts inside it. Write the function with type hints. Then write two pytest unit tests, one that catches outer-list mutation and one that catches inner-dict mutation."*


Verify the response: (1) the function uses `copy.deepcopy` (or equivalent) rather than just `record.copy()`; (2) both tests use `is`/`==` correctly (the inner-dict test should compare *contents* of the inner dict with `==`, not `is`); (3) the tests use realistic data with nested dicts, not just flat dicts (otherwise the second test cannot catch the bug).


**Q3.** Aiyana, at Beacon Health AI, builds a small cache of "recently seen patient IDs" to deduplicate incoming clinical events:


```
class PatientSeen:
    def __init__(self):
        self.seen = set()

    def has_seen(self, patient_id):
        if patient_id in self.seen:
            return True
        self.seen.add(patient_id)
        return False
```


A teammate asks: "Can I make `PatientSeen` instances hashable so I can use them as dictionary keys in another structure?" Answer the teammate. What is the correct answer, and why? If they really wanted hashability, what would they have to give up?


**Answer:** The correct answer is: *No, you should not make `PatientSeen` instances hashable, because they are mutable.*


The reasoning: a hashable object's hash must remain stable for the object's entire lifetime, because dictionaries and sets compute hashes once at insertion and look up by hash thereafter. If a mutable object is used as a dict key and then mutated, the dict will silently lose track of it. A `PatientSeen` instance's only meaningful state is its `seen` set, which is mutated every time `has_seen` is called. Any hash function derived from `self.seen` would be unstable; any hash function not derived from `self.seen` (e.g., `id(self)`) is the default identity-based hash you already inherit from `object`, which is fine but means two instances with the same contents are still treated as distinct keys.


If they really wanted hashability with content-based equality, they would have to give up mutability: make `PatientSeen` immutable (e.g., `frozenset` instead of `set`), and provide a method that returns a *new* `PatientSeen` with the additional patient added rather than mutating in place. Functional-style code does this routinely, at the cost of constructing a new object per update.


For the teammate's actual use case, the right pattern is probably to skip the wrapper entirely and use a `defaultdict(set)` or a `dict[str, set[str]]` keyed by some natural identifier (a session ID, an event-stream ID, etc.). The wrapper is adding a layer of indirection that does not serve the purpose.


**AI sub-question.** Ask Claude: *"Should I make a class with internal mutable set state hashable so I can use it as a dictionary key? Argue both sides briefly, then state the conventional Pythonic answer and the reasoning."* Verify: the response should land on "no, because hashable + mutable breaks dictionary invariants" and should mention either `@dataclass(frozen=True)` or `frozenset` as the path to a hashable variant if hashability is essential.


**Q4.** Demonstrate, with a 10-15 line snippet, the late-binding closure bug from §2.13 in a context that feels realistic, not a contrived example. Then show the fix using the default-argument idiom. Then describe one situation in production Python where you would actually run into this bug in real code.


**Answer:**


A realistic scenario: registering event handlers in a loop.


```
# BUGGY: all handlers print the same final value of `event_name`
event_handlers = []
for event_name in ("click", "hover", "scroll"):
    def handler():
        print(f"handling {event_name}")
    event_handlers.append(handler)

# Later...
for h in event_handlers:
    h()
# Prints: "handling scroll" three times.
```


The fix:


```
event_handlers = []
for event_name in ("click", "hover", "scroll"):
    def handler(event_name=event_name):
        print(f"handling {event_name}")
    event_handlers.append(handler)

for h in event_handlers:
    h()
# Prints: "handling click", "handling hover", "handling scroll"
```


The `event_name=event_name` parameter binds the *current* loop value to the function's default argument, capturing it at definition time rather than closing over the loop variable.


An alternative fix using `functools.partial`:


```
from functools import partial

def make_handler(name):
    return partial(print, f"handling {name}")

event_handlers = [
    make_handler(event_name)
    for event_name in ("click", "hover", "scroll")
]
```


Or, cleaner still in modern code, a factory function:


```
def make_handler(name):
    def handler():
        print(f"handling {name}")
    return handler

event_handlers = [
    make_handler(event_name)
    for event_name in ("click", "hover", "scroll")
]
```


The factory function creates a new closure for each call, so each closure sees its own `name` (the parameter of `make_handler`), not the shared loop variable.


**Real-world situation.** Anywhere you generate callbacks, partial applications, or deferred computations in a loop. Examples:


- Registering Flask or FastAPI routes dynamically: `for path, handler_name in routes: app.add_url_rule(path, view_func=...)` where the view function closes over a loop variable.
- Generating Tkinter button command callbacks: `for label in labels: btn = Button(command=lambda: do_thing(label))` produces buttons that all do the same thing on click.
- Pytest parametrized fixtures generated programmatically.
- Building a list of `functools.partial`-like wrappers where you forget to bind eagerly.


The bug is one of the most common Python interview questions because it cleanly tests whether the candidate understands closures and binding semantics, and it is also one of the most common bugs in real codebases because the broken version *looks correct* until you actually run the callbacks.


**AI sub-question.** Ask Claude: *"Here's a Python loop that creates a list of zero-argument callbacks. When I run them all, they all print the same value, which is the last value of my loop variable. What's the bug and what are two idiomatic ways to fix it?"* Verify: the response should name "late-binding closure" or "loop-variable closure capture," should show both the `=default` fix and the factory-function fix, and should not suggest something baroque like a `lambda i=...: lambda: ...` double-wrap that obscures the real fix.


### Think Deeper


**Q1.** Python's design choice to make everything an object, with no primitive-vs-object distinction, has consequences that ripple through the language: dynamic dispatch on every operation, per-object memory overhead, the small-integer cache as a counter-optimization, the GIL partly to protect refcounting. Java's design choice was different: primitives vs reference types, with autoboxing as a patch. C#'s was different again: structs vs classes, with similar trade-offs to Java. Argue (a) the position that Python made the right call for its target use case, and (b) the position that Python's design choice imposes costs we still pay in 2026. Conclude with your own assessment.


**Answer:**


**(a) Python made the right call.** The all-objects design is the foundation of everything that makes Python pleasant to write. Polymorphism is uniform: you can put anything in a list, pass anything to a function, store anything as a dict value, without ceremony. Reflection is free: every object knows its type, can introspect its attributes, can be serialized, can participate in protocols. The data model is small enough to fit in a working programmer's head: a few core concepts (objects, names, types, bindings) explain enormous swaths of behavior. Compare to Java's autoboxing rules, which have notoriously surprising performance characteristics; or C++'s value-vs-reference semantics, which require nontrivial study to use correctly.


For Python's target use case (scripting, exploratory work, glue code, scientific computing, data manipulation), the per-object overhead is invisible. Scripts that run for a few seconds do not notice the memory cost of object headers. Researchers iterating in Jupyter do not notice the dispatch cost of dynamic types. The flexibility *enables* the workflow; making everything an object was the engine of Python's adoption in those domains. Even the JIT-and-types movement in scientific Python (NumPy, PyTorch, Numba) is comfortable because the JITed kernels live *inside* the all-objects framework: NumPy arrays are themselves Python objects, just ones with deeply optimized internals. The model survived contact with high-performance numerics.


**(b) Python pays costs.** The all-objects design is also why CPython is the slowest mainstream language. Every arithmetic operation dispatches through object methods. Every attribute access walks a chain of dictionaries. Every loop variable is an object. The interpreter cannot specialize away these costs without losing some of the language's dynamism. The GIL exists partly because the reference counting that maintains the all-objects model needs serialized access, and removing the GIL (PEP 703) requires switching to *biased* and *thread-local* reference counts plus extensive interpreter rework. The free-threaded transition (Chapter 21) is a multi-year, several-person-decades effort directly attributable to the design choice. Memory overhead is real: an empty Python object is 16 bytes on 64-bit CPython, plus per-instance dict (100+ bytes) unless `__slots__` is used. For 100M small objects, you have gigabytes of overhead before any user data.


The compensating design choice was the C API, which lets performance-critical code escape the interpreter. The architectural pattern of "Python on top, C below" exists because Python on top alone is too slow. We would have been better off, the argument goes, with a language that had a cleaner story for value types from the start (Julia comes closer, and Mojo is explicitly trying).


**(c) Assessment.** Python made the right call *for its time and its niche*. In 1991, when computers had 8 MB of RAM and 25 MHz CPUs, the per-object overhead was significant, but the language was small enough that it ran fine for scripting. By 2010, when computers had 8 GB of RAM and the data-science boom made glue-language productivity the dominant cost, Python's design fit perfectly. The cost is real and we pay it daily, but the design enables a level of expressiveness and consistency that competitors with primitive-types-and-objects approaches give up. If you were designing a new language *today*, in 2026, with the benefit of hindsight, you might choose differently. But you would also lose the cohesion of "everything is an object," which is one of the reasons Python feels good to write. The free-threaded transition is the most honest test: the community is choosing to spend years of engineering to remove the GIL rather than to abandon the all-objects model. That is a vote.


**Q2.** Imagine a hypothetical "Python without mutable objects." Lists, dicts, sets, and class instances would all be immutable. Operations that currently mutate (e.g., `list.append`) would instead return new objects. Argue that this would be (a) a better language for some uses, (b) a worse language for other uses, and (c) explain why Python in fact made the choice it did. Reference at least one mainstream language that took the immutable-by-default approach.


**Answer:**


**(a) Better.** An immutable-by-default Python would eliminate large categories of bugs. The mutable-default trap would not exist. The "function silently mutates its argument" bug would not exist. Aliasing bugs (`a` and `b` point to the same list, mutating one mutates the other from `b`'s perspective) would not exist. Concurrent code would be vastly easier to reason about; threads would not have to coordinate on mutable shared state. Code would be more amenable to memoization and caching, because pure functions of immutable inputs are trivially cacheable. Many bugs that today require a debugger to find would simply not be possible.


Clojure, the JVM-based Lisp, is the mainstream language closest to this vision. Clojure's collections are persistent and immutable; "modifying" a vector returns a new vector that shares structure with the old one. The runtime cost is small (structural sharing makes most operations logarithmic instead of constant, which is rarely the bottleneck). Clojure programs are famously easier to reason about, especially in concurrent settings. Rust, while not immutable by default, requires explicit `mut` annotations and prevents many aliasing bugs through its ownership system, and is a more recent example of a language that takes mutability seriously enough to make it a first-class concern.


**(b) Worse.** Immutability imposes costs that are invisible in small programs and crushing in some workloads. Consider building a list of 10 million integers, one at a time. With mutability, `append` is amortized O(1); the total time is O(n). With immutability, each "append" returns a new list, requiring at minimum a fresh pointer-array allocation and structural-sharing-tree maintenance; the total time is O(n log n), and the constant factors are 5x to 20x worse. For programs whose entire purpose is to assemble large data structures (which is most scientific Python), this is a deal-breaker.


NumPy's entire premise is *mutable* arrays: you allocate a big array once and write into it. Pandas builds DataFrames incrementally, often by mutating. Machine-learning training loops mutate weight tensors in place to save memory (a 70-billion-parameter model's weights are 140 GB; you cannot afford to copy on every update). The "Python won AI" story is in significant part the story of Python letting you write *fast mutating code* in C while presenting a pleasant Python facade. An immutable Python would not have won.


Beyond performance, some idioms are clearer with mutation: a state machine, a counter incrementing through a loop, a cache that fills up over time. Forcing all of those into "rebind to a new immutable object" produces code that is technically correct but ceremonially verbose.


**(c) Why Python chose mutability.** Python was designed in 1989, before Clojure existed and before persistent-data-structure research had matured. The implementation cost of efficient immutable data structures was much higher then than now. Guido was also designing for scripting and teaching, both of which benefit from a low-ceremony mental model where "modify this list" looks like *modify this list*. The mutable-by-default choice fit the era and the audience. By the time persistent data structures were mainstream (early 2010s), Python had ten million lines of production code assuming mutability, and a transition was unthinkable.


Python's compromise was to make *some* core types immutable (strings, tuples, integers, frozensets) so the language has the ingredients for safe code. Code that uses tuples instead of lists, frozensets instead of sets, and `@dataclass(frozen=True)` instead of mutable classes gets many of the benefits of an immutable-by-default language without giving up the mutable workhorses where they are needed. The discipline is on the programmer, not the language. This is recognizably *Python's philosophy*: give you the tools, trust you to use them, accept that some programmers will misuse them and that the bugs are worth the productivity. Whether that bargain is the right one is a question of taste; in 2026, the answer is overwhelmingly *yes for Python's niche*, and the answer for the rest of computing remains contested.


**Q3.** Imagine you are teaching someone who has only ever programmed in JavaScript, and they are confused that this Python code surprises them:


```
def add_user(name, users=[]):
    users.append({"name": name, "id": len(users)})
    return users

print(add_user("Ada"))     # [{"name": "Ada", "id": 0}]
print(add_user("Linus"))   # [{"name": "Ada", "id": 0}, {"name": "Linus", "id": 1}]
```


They say: "But in JavaScript, `function add_user(name, users=[]) { ... }` creates a fresh empty array every call. Why is Python different?" Write a 250-word explanation that uses *their* mental model (JavaScript's default parameters create fresh values per call) as a starting point and walks them to Python's actual behavior.


**Answer:**


JavaScript's default parameters work the way you described: every call evaluates the default expression fresh, so `function add_user(name, users=[]) { ... }` produces a new empty array each time. Java does something similar with method overloading. Most languages with default parameter values evaluate them at call time. Python made a different choice, and once you see the rule it picks, the behavior becomes consistent rather than strange.


Python evaluates default expressions exactly once: at the moment the function definition is executed, which is when the `def` statement runs (usually at module import time). The resulting value is stored on the function object itself, in a tuple called `__defaults__`. Every call that does not pass an explicit value for the parameter uses *that one stored value*. For an immutable default like an integer or a string, this is invisible: there is only ever one value, and no call can change it. For a mutable default like a list, every call that uses the default sees the same list, and any mutation persists across calls. That is what is happening in your example: the list is created once when `def add_user(...)` runs, then mutated by each call.


The reason Python made this choice: defaults are stored on the function object, and Python's data model is consistent about storing things on objects rather than recomputing them on each access. Recomputing defaults each call would mean re-evaluating arbitrary expressions in arbitrary scopes, which would slow function calls and could have side effects each time.


The Pythonic workaround is the None-sentinel pattern: use `users=None` as the default, then `if users is None: users = []` inside the body. This gives you "fresh empty list per call" behavior, explicitly. It is a small ritual, but it is the one you adopt to live comfortably with Python's evaluation rule.


**Q4.** *Case study (hypothetical).* Imagine a Python payment-processing service at a mid-sized fintech. The service reads pending transfer instructions from a queue, looks up each recipient's account record from an in-memory dict keyed on a record object, and dispatches the wire. One Tuesday in production, 0.4% of transfers route to the wrong account — undetected for six hours, recoverable but embarrassing. The team's first hypothesis is "Python identity-vs-equality bug somewhere in the dict lookup." Walk through three Python-shaped bugs from this chapter's concepts that could produce "dict lookup silently returns the wrong account record." For each, name the §-pointer and the one-line fix. Then state which of the three you think is most likely the actual culprit *in a typical Python codebase* and why. (The scenario is hypothetical; real-world payment incidents usually trace to UI/UX, workflow, or operator-error sources rather than Python language semantics — but this thought exercise sharpens the skill of recognizing the language-level failure modes when they do occur.)


**Answer (model exemplar):**


Three plausible Python-shaped bugs that match the failure description:


1. **Mutable key whose hash silently drifts.** The dict is keyed on an account-record object. The class defines `__hash__` returning an int based on the record's `id` field, making the record hashable. A later step in the pipeline mutates that `id` field for one record (a "data correction" path; a "merge-duplicate-records" routine). The hash no longer matches where the record sits in the hash table; `dict.get(record)` rehashes and looks in the wrong bucket; the lookup either returns `None` (triggering a fallback path) or, worse, collides with a different bucket and returns a different account's data. Chapter concept: hash invariants (§2.7) — mutable objects with content-based hashes break the dict contract. Fix: use the account-number *string* as the key, not the record object; or make the record a `frozen=True` dataclass so the field can't drift after insertion.


2. **Identity vs equality on type-mixed account IDs.** Two source systems ship account IDs differently: one as `str` (`"0001234"`), the other as `int` (`1234`). `"0001234" == 1234` is False; `int("0001234") == 1234` is True. A dict keyed on the unstring-coerced form silently misses lookups from the other source; a fallback constructs a different mapping that routes wrong. Chapter concept: `is` vs `==` plus type-mixed lookups (§2.6, §2.7). Fix: normalize all account IDs to a canonical type (always `str`, zero-padded) at the boundary where they enter the service.


3. **Default-mutable accumulator in a batch helper.** `def batch_transfer(accounts, transfers=[]):` — across multiple calls to `batch_transfer`, the same `transfers` list accumulates, mixing one job's pending transfers with the next's. When the dispatcher consumes `transfers[0]`, it gets an old transfer destined for a different account. Chapter concept: mutable-default trap (§2.13). Fix: `transfers=None` + `if transfers is None: transfers = []` inside the body.


**Most likely culprit in a typical Python codebase:** variant #1 (mutable key / hash drift). The temptation to use rich domain objects as dict keys is constant — it reads naturally (`accounts[record].notify()`). The failure mode is silent (the dict returns the wrong record but doesn't crash), it survives most tests (which use freshly-constructed records that haven't been mutated), and it surfaces only when a specific mutation path runs in production. Variant #2 (type-mixed IDs) is also common but usually surfaces as a missing key (KeyError) rather than a wrong-record return; it's loud, debugged on day one. Variant #3 (mutable default) shows up early in unit tests because every test sees the accumulated state.


The general discipline: **never use mutable objects as dict keys.** Use a stable, typed identifier (string or `frozen=True` dataclass) and the entire class of bug disappears. This is one of the highest-leverage rules in Python: it eliminates a silent-wrong-answer class with minimal code change. *Hash-stability is not optional* — it's the dict contract, and the language enforces it loudly only when the violation is provable at insertion time, not when it drifts later.


---


## Chapter Summary


We took the load-bearing sentence of Python, *"everything is an object, and variables are names bound to objects,"* and unpacked it. We saw that an object is the triple of identity, type, and value; that names are bindings in a namespace rather than boxes that contain values; that mutation and rebinding are distinct operations; and that the mutable/immutable distinction has consequences in nearly every chapter that follows.


We hit the small-integer cache and saw why `is` is treacherous for value comparisons. We saw string interning and learned the same lesson again. We met the hash contract that ties `__eq__` and `__hash__` together and saw why mutable classes are usually unhashable. We learned the shallow-vs-deep copy distinction and the patterns that produce each. We learned the garbage collector's two parts, reference counting and the cycle collector, and what each is good for. We learned `__slots__` as the optimization for memory-sensitive cases.


We met Aiyana for the first time, caught a mutability bug in a teammate's PR, and saw the Morning Checklist she uses when reviewing AI-generated code involving mutability. We met Thread C lie #5, the family of subtle scope and identity bugs, with the late-binding-closure pattern as the headline example.


We are now equipped to read Python code with confidence. The strange behaviors we have not yet encountered will, once we hit them, fit into the model we just built. Chapter 3 takes the next step: we will examine the *philosophy* layered on top of the data model, the Zen of Python and where it contradicts itself, the EAFP-versus-LBYL choice, duck typing as a design decision, and we will meet Wen Park, the OSS contributor who is the book's voice of "Pythonic."

© Socratopia — socratopia.app← PreviousWhy Python, The Lingua Franca of the AI EraNext →Pythonic Philosophy, the Zen, EAFP, and Where Python Contradicts Itself•*We met Aiyana, learned Beazley what-does-this-do teaching mode, and named Thread C lie number five along the way. Chapter 3 climbs to the philosophy layer — the Zen, EAFP, duck typing, and Wen Park. Want to keep going together?

Download FreeSocratopia · No reading required · No language barrier