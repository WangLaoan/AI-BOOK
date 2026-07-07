# Chapter 5: Collections — The Four Workhorses (and the Modern Containers)


A working Python program is almost always a story told through four data structures: lists, tuples, dictionaries, and sets. Every NumPy array, every Pandas DataFrame, every Pydantic model, every cache and every queue is built on top of one of these or a small modular extension of them. Mateo Vargas, our climate-research protagonist, has been writing Python for eight years, and if you asked him to show you the bones of his current wildfire-risk codebase, you would see lists holding model results, dicts keyed by station identifiers, tuples of `(latitude, longitude, elevation)` triples, and sets to deduplicate observation timestamps. The names of his variables would tell the domain story; the *shapes* of his data would tell the language story.


This chapter teaches you to choose between these four, the time complexity intuition that lets you reach for the right one without thinking, and the modern containers (`namedtuple`, `defaultdict`, `Counter`, `deque`, `dataclass`, `TypedDict`) that extend the workhorses. The next chapter (5.5) is dedicated entirely to dictionaries because Python's dict is *the* most-leveraged data structure in the language. Chapter 7 covers the dataclass-first stance for structured data; here we introduce dataclasses and TypedDict so you recognize them when they appear.


## 5.1 The Four Workhorses


Choose the right container with one question: what do you need from this data?


### List


Ordered, mutable, indexable. The default sequence. Use lists when you have a sequence of items you might want to append to, iterate over, or index into:


```
patients = []
for record in stream:
    if record.is_clinical:
        patients.append(record)

for p in patients:
    process(p)

first = patients[0]
last = patients[-1]
```


Time complexity intuition: append is amortized O(1); index is O(1); `in` is O(n); inserting at the front is O(n) (everything shifts). For deque-like operations (append/pop at both ends), use `collections.deque`, not list.


### Tuple


Ordered, *immutable*, indexable. The default *record*. Use tuples when you have a fixed set of related values that travel together:


```
location = (37.7749, -122.4194)  # (latitude, longitude)
rgb = (255, 128, 0)
db_credentials = (host, port, user, password)

# Tuple unpacking is one of Python's pleasures:
lat, lon = location
r, g, b = rgb
```


The immutability lets you use tuples as dict keys and set elements (as long as their contents are also hashable), which is a recurring practical advantage. The fixed-arity feel makes them slightly more honest than lists for record-like data: a tuple of three things really has three slots; a list could grow to a hundred.


For named records, prefer `NamedTuple` or `dataclass` (§5.7) over bare tuples. A `tuple(latitude, longitude)` requires you to remember which position is which; a `Location(latitude=37.7749, longitude=-122.4194)` reads the meaning directly.


### Dictionary


Unordered (insertion-ordered since 3.7, which is now a guarantee), mutable, key-value. The workhorse for "lookup by name." Use dicts whenever you map from one thing to another:


```
station_temperatures = {
    "KSEA": 18.3,
    "KPDX": 21.7,
    "KSFO": 15.9,
}

t = station_temperatures["KSEA"]
station_temperatures["KBOI"] = 27.8
```


Time complexity: lookup, insertion, and deletion are all amortized O(1). Iteration is O(n). The "insertion order is preserved" guarantee (officially since Python 3.7, in practice since CPython 3.6) means iterating a dict gives you the keys in the order they were added, which is usually what you want and saves a lot of `OrderedDict` ceremony.


Chapter 5.5 is dedicated to dicts. They deserve their own chapter because the patterns built around dicts (dispatch tables, dict comprehensions, the merging operators) are some of the most leveraged tools in Pythonic code.


### Set


Unordered, mutable, unique elements. The workhorse for deduplication and membership tests:


```
seen = set()
for event in stream:
    if event.id not in seen:
        seen.add(event.id)
        process(event)

# Set arithmetic:
admins = {"alice", "bob"}
employees = {"alice", "bob", "carol", "dave"}
non_admin_employees = employees - admins   # {'carol', 'dave'}
common = admins &#x26; employees                # {'alice', 'bob'}
all_humans = admins | employees            # {'alice', 'bob', 'carol', 'dave'}
```


Time complexity: insertion, deletion, and `in` test are O(1). The set arithmetic operators (`-`, `&#x26;`, `|`, `^`) make Python a comfortable language for set-theoretic logic.


The hashability requirement: set elements must be hashable. You can have a set of strings, integers, tuples (of hashable elements), or frozensets. You cannot have a set of lists or dicts (those are mutable, hence unhashable per the contract in Chapter 2 §2.7).


If you need an immutable set (e.g., to use as a dict key), use `frozenset`:


```
common_passwords = frozenset({"password", "123456", "letmein"})
checkers = {common_passwords: "easy"}
```


`frozenset` is to `set` what `tuple` is to `list`: the immutable cousin.


## 5.2 Which Workhorse for Which Job


A practical decision tree.


- "I have a sequence of items, possibly growing": **list**.
- "I have a fixed-size record of related but possibly different-typed fields": **tuple**, or better, **NamedTuple** / **dataclass**.
- "I want to look up values by a key": **dict**.
- "I want unique items and fast membership tests": **set**.
- "I want both order and uniqueness": **dict with dummy values** (the keys are ordered and unique), or `dict.fromkeys(iterable)`.
- "I have a fixed small set of choices and I want a type-checker to know about them": **enum** (we cover briefly in §5.10).
- "I want to count things": **collections.Counter** (§5.6).
- "I want a queue or stack with fast push/pop at both ends": **collections.deque** (§5.6).


Reach for the simplest structure that meets your needs. A `set` of strings is simpler than a `dict[str, bool]`. A `list[Tuple[str, int]]` is simpler than a `list[dict]` when the tuple's fields are well-known. The cognitive cost of more elaborate structures compounds; the simplicity of well-chosen primitives is a gift to the reader of your code.


## 5.3 Time Complexity at Intuition Level


You do not need to know Big-O for a Python certification; you do need an intuition for which operations are cheap and which are expensive on the workhorses. The table below is the one you should be able to reproduce from memory.


| Operation | list | tuple | dict | set |
|---|---|---|---|---|
| Index by position `x[i]` | O(1) | O(1) | N/A | N/A |
| Lookup by key `x[k]` | N/A | N/A | O(1) avg | N/A |
| Membership `v in x` | O(n) | O(n) | O(1) avg | O(1) avg |
| Append / add | O(1) amort | N/A | O(1) avg | O(1) avg |
| Insert / delete at position 0 | O(n) | N/A | N/A | N/A |
| Iteration | O(n) | O(n) | O(n) | O(n) |
| `len(x)` | O(1) | O(1) | O(1) | O(1) |


The two most consequential lines are *membership*: `in` is O(n) for list and tuple, O(1) for dict and set. If your code does `if x in collection` repeatedly and `collection` is a list, you may be spending O(n*m) time on what should be O(m). The fix is almost always to convert to a set (or to use a dict as a set with arbitrary values).


A real example. Mateo's wildfire model has 50,000 station IDs. For each of 1,000,000 events, the code checks "is the event's station in our active set?" If `active_stations` is a list, the total cost is 50 billion comparisons (50,000 * 1,000,000), about an hour at typical Python speed. If `active_stations` is a set, the total cost is 1 million hash-and-compare operations, about a second. Mateo's first version was a list; his second was a set; the speedup was real and the change was a single line. This is the kind of intuition the working programmer carries.


## 5.4 List Operations You Should Know


Beyond `append`, `pop`, indexing, and slicing, the list type has a few methods that come up daily.


```
items = [3, 1, 4, 1, 5, 9, 2, 6]

items.sort()                # in-place sort; items is now [1,1,2,3,4,5,6,9]
sorted_items = sorted(items, reverse=True)  # new list; original unchanged

items.reverse()             # in-place
reversed_items = list(reversed(items))      # new iterator -> list

items.count(1)              # how many 1's
items.index(5)              # position of first 5; ValueError if absent
items.extend([10, 11])      # in-place, like a multi-append
items += [10, 11]           # also in-place (augmented assignment)
items + [10, 11]            # new list (concatenation, not in-place)
```


The distinction between `sort` (in-place, returns None) and `sorted` (returns new list) is one of Python's small but important conventions: methods that mutate return None; functions and methods that produce new values return the new value. The same convention applies to `list.reverse` vs `reversed`, `list.append` vs `list + [item]`.


A particularly Pythonic operation: sorting by a key.


```
records = [
    {"name": "Alice", "age": 30},
    {"name": "Bob", "age": 25},
    {"name": "Carol", "age": 35},
]
records.sort(key=lambda r: r["age"])
# Now records is sorted by age: [Bob(25), Alice(30), Carol(35)]

# Stable sort, sort by multiple keys:
records.sort(key=lambda r: (r["age"], r["name"]))
```


The `key` function is called once per element, its return value is used as the sort key. Python's sort is *stable*, which means elements with equal keys retain their original relative order. Multi-key sorts are commonly expressed as tuple keys, which Python compares lexicographically.


For huge collections where you only need the top-k by some criterion, `heapq.nlargest` and `heapq.nsmallest` are faster than sorting and slicing:


```
import heapq
top_10_oldest = heapq.nlargest(10, records, key=lambda r: r["age"])
```


## 5.5 Slicing


Lists and tuples (and strings, and most sequence types) support slicing with the `[start:stop:step]` syntax:


```
items = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

items[2:5]      # [2, 3, 4]      indices 2 through 4 (stop exclusive)
items[:3]       # [0, 1, 2]      from start to index 3 exclusive
items[7:]       # [7, 8, 9]      from index 7 to end
items[::2]      # [0, 2, 4, 6, 8]  every second element
items[::-1]     # [9, 8, ..., 0]   reversed
items[1::3]     # [1, 4, 7]      every third, starting at 1
```


Slicing is *non-destructive*: it creates a new list. Slicing a list with `[:]` is the standard idiom for shallow-copying a list. Negative indices count from the end (`items[-1]` is the last element; `items[-3:]` is the last three). Out-of-range slice bounds are clamped silently (`items[100:200]` returns `[]` rather than raising), which is generous in a way that some other languages are not.


Assignment to a slice modifies the list in place:


```
items[2:5] = ["a", "b"]
# items is now [0, 1, 'a', 'b', 5, 6, 7, 8, 9]
# (replaced three elements with two; list shrank)
```


This is sometimes useful and occasionally surprising. The pattern is most often used to "splice" a sequence into the middle of a list.


## 5.6 The `collections` Module


The standard `collections` module provides several extensions to the four workhorses. Three of them come up daily.


### Counter


`Counter` is a dict subclass for counting hashable objects:


```
from collections import Counter

words = "the quick brown fox jumps over the lazy dog the quick fox".split()
c = Counter(words)
# Counter({'the': 3, 'quick': 2, 'fox': 2, 'brown': 1, ...})

c.most_common(3)       # [('the', 3), ('quick', 2), ('fox', 2)]
c["the"]               # 3
c["never_seen"]        # 0 (Counter returns 0 for missing keys, not KeyError)

c.update(["the", "cat"])
c["the"]               # 4
```


Counter handles three patterns elegantly: frequency counting, "top N most common" queries, and arithmetic between counters (`c1 + c2` adds counts; `c1 - c2` subtracts, dropping zeros; `c1 &#x26; c2` is element-wise min; `c1 | c2` is element-wise max). For analytics on bags of items, Counter saves dozens of lines of manual dict-handling.


### defaultdict


`defaultdict` is a dict subclass that automatically creates missing keys using a factory function:


```
from collections import defaultdict

# Group records by some key, without ceremony:
groups = defaultdict(list)
for record in records:
    groups[record.station_id].append(record)

# vs the non-defaultdict version:
groups = {}
for record in records:
    if record.station_id not in groups:
        groups[record.station_id] = []
    groups[record.station_id].append(record)
```


The factory can be any zero-argument callable: `list`, `set`, `dict`, `int` (defaults missing values to 0), or a `lambda`. `defaultdict(int)` is a quick way to count things, though `Counter` is usually clearer for that specific case.


A common gotcha: `defaultdict` auto-creates the key *on read access*, not just on write. If you do `d["key"]` and the key didn't exist, it now exists with the default value, even if you didn't intend to insert it. This is occasionally surprising. The fix, if you want to check without inserting, is `if "key" in d:` (which does not trigger the default) or `d.get("key", default)` (which returns the default without inserting it).


### deque


`deque` (pronounced "deck") is a doubly-linked queue with O(1) append and pop at both ends:


```
from collections import deque

queue = deque()
queue.append(1)
queue.append(2)
queue.appendleft(0)        # add to the front
left = queue.popleft()     # remove from the front
right = queue.pop()        # remove from the back
```


Use `deque` when you need a queue (FIFO) or a stack with fast front-access. A `list` works as a stack (`list.append` and `list.pop()` are both O(1) at the right end), but as a queue it is slow (`list.pop(0)` is O(n) because everything shifts).


`deque` also supports a maximum length:


```
recent = deque(maxlen=100)
for event in stream:
    recent.append(event)
# `recent` keeps only the 100 most recent events; older ones drop off automatically.
```


This is a clean way to implement a sliding window without explicit length management.


### NamedTuple


`collections.namedtuple` and the typed version `typing.NamedTuple` give you a tuple with named fields:


```
from typing import NamedTuple

class Location(NamedTuple):
    latitude: float
    longitude: float
    elevation: float = 0.0

home = Location(37.7749, -122.4194)
home.latitude     # 37.7749
home[0]           # 37.7749 (still indexable like a tuple)
home._replace(elevation=15.0)   # new NamedTuple, original unchanged
```


NamedTuples are immutable, indexable, and self-documenting. They are a great choice for small immutable records, and they cost almost nothing in memory or speed compared to a bare tuple. For more complex records with methods, `@dataclass` (Chapter 7) is the modern preference. For lightweight records that travel together, NamedTuple is still excellent.


## 5.7 Dataclasses and TypedDict: A Brief Introduction


We will cover these in detail in Chapter 7. They appear so often in modern Python that you should recognize them now.


### dataclass


A `@dataclass` decorator turns a class into a record-like type with auto-generated `__init__`, `__repr__`, `__eq__`, and optionally other dunders:


```
from dataclasses import dataclass

@dataclass
class Patient:
    patient_id: str
    name: str
    age: int
    notes: str = ""

p = Patient(patient_id="P-001", name="Alice", age=30)
p.name           # 'Alice'
p.age = 31       # mutable by default
print(p)         # Patient(patient_id='P-001', name='Alice', age=31, notes='')
```


`@dataclass(frozen=True)` makes the instance immutable (assignment to fields raises). `@dataclass(slots=True)` adds `__slots__` for memory efficiency. The decorator is the modern Pythonic way to define data containers. Chapter 7 develops this pattern fully.


### TypedDict


A `TypedDict` is a dict whose key set and value types are known to the type checker:


```
from typing import TypedDict

class PatientDict(TypedDict):
    patient_id: str
    name: str
    age: int
    notes: str

p: PatientDict = {"patient_id": "P-001", "name": "Alice", "age": 30, "notes": ""}
```


`TypedDict` looks like a class definition but it does *not* create a class. At runtime, `p` is just a regular dict. The type checker (pyright, mypy) knows it has these specific keys and types, and will flag mistakes like `p["patient_id"] = 42` (wrong type) or `p["unknown_field"]` (key not declared).


TypedDict is most useful for typing data that originates as a dict (JSON, API responses, kwargs) without forcing the dict to be converted into a class.


## 5.8 List Comprehensions, Dict Comprehensions, Set Comprehensions


Comprehensions are Python's syntactic gift for building collections. They are not just a shorter for-loop; they are an *expression* that produces a collection, which means you can put them inline anywhere an expression is allowed.


```
# List comprehension:
squares = [n * n for n in range(10)]

# With a filter:
even_squares = [n * n for n in range(10) if n % 2 == 0]

# Dict comprehension:
square_map = {n: n * n for n in range(10)}

# Set comprehension:
distinct_lengths = {len(word) for word in words}

# Generator expression (lazy; covered in Chapter 9):
total = sum(n * n for n in range(1_000_000))
```


The general pattern for a list comprehension is `[expression for item in iterable if condition]`, optionally followed by additional `for` and `if` clauses to nest. Two-level nesting is acceptable; three-level is hard to read and usually wants to be a for-loop:


```
# Two levels, readable:
flat = [item for row in matrix for item in row]

# Three levels, getting harder:
trios = [
    (a, b, c)
    for a in range(10)
    for b in range(10) if b > a
    for c in range(10) if c > b
]

# Beyond three, use a for-loop or generator function.
```


A common subtle preference: when transforming dict values, use a dict comprehension rather than a `dict(...)` constructor with a list of tuples:


```
# Pythonic:
upper_keys = {k.upper(): v for k, v in d.items()}

# Less Pythonic:
upper_keys = dict([(k.upper(), v) for k, v in d.items()])
```


The comprehension form is shorter, faster (no intermediate list of tuples), and reads more directly.


## 5.9 Mateo's Collections in Action


Let us watch Mateo use these in a realistic context. He is building the data-loading layer for a wildfire-risk model. Each row of the input has a station ID, a timestamp, a fire-weather index, and a confidence rating. There are about 200,000 rows.


```
from collections import defaultdict, Counter
from dataclasses import dataclass

@dataclass(frozen=True, slots=True)
class Observation:
    station_id: str
    timestamp: str
    fwi: float
    confidence: float

# Loading rows...
observations: list[Observation] = []
for row in raw_csv_rows:
    if not row["fwi"]:        # skip rows with missing FWI
        continue
    obs = Observation(
        station_id=row["station"],
        timestamp=row["timestamp"],
        fwi=float(row["fwi"]),
        confidence=float(row["confidence"]),
    )
    observations.append(obs)

# Group by station:
by_station: dict[str, list[Observation]] = defaultdict(list)
for obs in observations:
    by_station[obs.station_id].append(obs)

# Count observations per station, top 10:
counts = Counter(obs.station_id for obs in observations)
top_stations = counts.most_common(10)

# Set of all unique timestamps observed at any station:
all_timestamps = {obs.timestamp for obs in observations}

# Filter to high-confidence observations only:
reliable = [o for o in observations if o.confidence >= 0.8]
```


This is what idiomatic Python looks like in practice. A frozen dataclass for the record type (so observations can be set elements or dict keys; and instances are immutable to prevent accidental mutation). A list for the unordered collection of observations. A `defaultdict(list)` for the grouping. A `Counter` for the frequency analysis. A set comprehension for deduplication. A list comprehension with filter for the reliable subset.


Each tool is the right tool for its purpose. None of them requires defensive code or boilerplate. The result is a short, readable, fast load layer that handles 200,000 observations in about a second.


## 5.10 The enum Module


A brief detour because enums come up regularly.


```
from enum import Enum

class Severity(Enum):
    LOW = 1
    MEDIUM = 2
    HIGH = 3
    CRITICAL = 4

s = Severity.HIGH
s.name         # 'HIGH'
s.value        # 3
list(Severity) # [Severity.LOW, Severity.MEDIUM, Severity.HIGH, Severity.CRITICAL]
```


Enums are the right answer when you have a small fixed set of choices and you want the type system (and your reader) to know about them. They are clearer than magic strings (`severity == "high"`) and safer than integer constants (no accidental `severity == 5` where 5 is not a valid value).


Variants include `IntEnum` (values are integers; comparable as ints), `StrEnum` (values are strings; new in 3.11), and `Flag` (bitwise-combinable). For most cases, `Enum` is enough.


For configuration choices, error codes, status fields, and similar "this is one of these specific values" cases, prefer an enum to a string or integer. The type checker will catch many typos; the IDE will autocomplete; the code reads better.


## 5.11 AI Collaboration Sidebar: Prompt Comparison for Choosing a Collection


**Task:** You have a stream of clinical events, each with a patient ID and a timestamp. You need to deduplicate (same patient + same timestamp = duplicate), maintain insertion order of first-seen events, and produce the deduplicated list.


**Prompt A (vague):**


> "Write Python to deduplicate a list of events by patient_id and timestamp."


Likely output:


```
def dedupe(events):
    seen = []
    out = []
    for e in events:
        key = (e.patient_id, e.timestamp)
        if key not in seen:
            seen.append(key)
            out.append(e)
    return out
```


This works. It is also O(n^2) because `key not in seen` is O(n) on a list, and we do it n times. For 50,000 events, that is 2.5 billion comparisons, ~30 seconds in Python. For 500,000 events, it is hopeless.


**Prompt B (specific):**


> "Write a function `dedupe_events(events)` that deduplicates events by the tuple (patient_id, timestamp), preserving the insertion order of the first occurrence of each unique pair. Use a set for O(1) membership tests. Include type hints and a docstring."


```
from typing import Iterable, TypeVar
T = TypeVar("T")

def dedupe_events(events: Iterable[T]) -> list[T]:
    """Return events with duplicates removed, preserving first-seen order.

    Duplicate detection uses (event.patient_id, event.timestamp). The function
    iterates events once, in O(n) time, using a set for O(1) membership tests.
    """
    seen = set()
    out = []
    for e in events:
        key = (e.patient_id, e.timestamp)
        if key not in seen:
            seen.add(key)
            out.append(e)
    return out
```


The diagnostic difference: vague prompts produce O(n^2) code on list-based deduplication. Specific prompts that *name the data structures* (set, not list, for the seen tracker) produce correct linear-time code. The skill is to know what you want and ask for it.


A 2026 variant of this same task uses a different idiom in pure Python 3.7+:


```
def dedupe_events(events):
    """Same effect, fewer lines. dict preserves insertion order since 3.7."""
    return list({(e.patient_id, e.timestamp): e for e in events}.values())
```


The dict comprehension keys by the dedup-tuple; duplicates overwrite earlier entries but you can choose to skip overwrites by using `setdefault`. The order is preserved by dict's insertion-order guarantee. This is a one-liner that does what the longer function does and is faster (one pass through the events, one pass to extract values). The cost is that it is less obvious to a reader who has not internalized the dict-insertion-order guarantee. Both versions are Pythonic; the choice depends on your team's familiarity with the idiom.


## 5.X Exercises


### Concept Check


**Q1.** You have a list of 100,000 strings and you need to check, for each of 1,000,000 incoming queries, whether the query string is in the list. Why is this slow? What single-line change makes it fast, and why?


**Answer:** The membership operator `in` on a `list` is O(n): Python has to compare the query against each element until a match is found (or all are exhausted). For 1,000,000 queries against a 100,000-element list, you do up to 100 billion string comparisons, on the order of 5 minutes in Python.


The fix is to convert the list to a `set`:


```
allowed = set(allowed_list)
```


Now `query in allowed` is O(1) average case (hash table lookup with hash-then-compare). The 1,000,000 queries cost ~1,000,000 lookups, on the order of a second. The conversion to set is O(n) once, paid up front.


This pattern is the single most common Python performance fix in the wild. It is also the most common code-review note for AI-generated code: an LLM will write `if x in some_list:` in a loop without noticing the resulting O(n*m) complexity. Catch it in review.


**Q2.** Why does this raise `TypeError: unhashable type: 'list'`?


```
unique_pairs = set()
unique_pairs.add([1, 2])
```


What is the right way to express the intent?


**Answer:** Sets require hashable elements. Lists are mutable, and therefore unhashable by the contract in Chapter 2 §2.7: hashable objects must have a hash that does not change over their lifetime, and a mutable object's hash would be inconsistent.


The intent is presumably "I want a set of pair-like objects." The right way is to use an immutable container:


```
unique_pairs.add((1, 2))    # tuple, hashable
```


Tuples of hashable elements are themselves hashable. Frozensets, namedtuples, and frozen dataclasses also work. If you genuinely need mutable elements in a set-like structure, you can use the elements' identities (`id(obj)`) as keys in a dict, or use a list with explicit deduplication, or wrap the list in a frozen container.


This is one of the small consistency checks Python makes on your data structures. The error is loud rather than silent, which is exactly the Zen's "errors should never pass silently" in action.


**Q3.** What is the difference between:


```
result = []
for x in items:
    result.append(transform(x))
```


and:


```
result = [transform(x) for x in items]
```


Is one preferable to the other? Why?


**Answer:** The two produce the same result. The differences are stylistic and performance-related.


*Stylistic.* The comprehension is more idiomatic Python; it expresses "build a list by applying transform to each item" as a single expression. The explicit loop expresses it as a sequence of imperative steps. Both are correct, but for a simple transformation, the comprehension is preferred because it makes the intent clearer at a glance: "this produces a list" vs "this does something in a loop and the list happens to be the result."


*Performance.* The comprehension is roughly 20-30% faster on CPython for simple transformations. The reason: the comprehension's bytecode uses `LIST_APPEND` which is faster than the bound-method lookup and call (`result.append(...)`) the explicit loop performs each iteration. The speed difference is rarely the deciding factor; the readability difference is.


*When to use which.* Prefer the comprehension for simple `transform(x)` or `transform(x) if predicate(x) else other(x)`. Switch to an explicit loop when (a) the transformation has multiple statements per iteration (try/except, multiple assignments, side effects), (b) the comprehension would be more than two `for` levels deep, or (c) you are accumulating into multiple collections at once. The explicit loop is fine; the comprehension is preferred where it fits.


**Q4.** A teammate writes:


```
unique_visitors = []
for visit in visits:
    if visit.user_id not in unique_visitors:
        unique_visitors.append(visit.user_id)
```


Identify three things wrong (or suboptimal) with this code and write the Pythonic equivalent.


**Answer:**


Three issues:


1. **O(n^2) complexity.** `visit.user_id not in unique_visitors` is O(n) on a list. Across all visits, this is O(n^2). For 100K visits this is 10 billion comparisons. A set fixes it.
2. **Naming.** The variable is called `unique_visitors` but holds user IDs, not visitors. Rename it to `seen_user_ids` or just `seen`.
3. **Imperative pattern when a set comprehension or set constructor would express the intent more directly.**


The Pythonic equivalent:


```
unique_user_ids = {visit.user_id for visit in visits}
```


Or, if order of first appearance matters:


```
seen = set()
ordered_unique_user_ids = []
for visit in visits:
    if visit.user_id not in seen:
        seen.add(visit.user_id)
        ordered_unique_user_ids.append(visit.user_id)
```


Or, using the dict-preserves-order idiom (3.7+):


```
ordered_unique_user_ids = list({visit.user_id: None for visit in visits})
```


Choose by the constraint: a `set` if order does not matter; the explicit-seen loop if order matters and clarity is the priority; the dict idiom if you want the one-liner and the team is comfortable with the pattern.


**Q5.** Compare these two patterns:


```
# Pattern A
counts = {}
for word in words:
    if word in counts:
        counts[word] += 1
    else:
        counts[word] = 1

# Pattern B
from collections import defaultdict
counts = defaultdict(int)
for word in words:
    counts[word] += 1

# Pattern C
from collections import Counter
counts = Counter(words)
```


When would you prefer each? Are there cases where one is wrong?


**Answer:**


**Pattern A (plain dict).** Works on any Python version with no imports. Verbose. Acceptable for one-off code; suboptimal for production code where readability matters.


**Pattern B (defaultdict).** Cleaner than A, no special imports beyond `collections`, integrates well into larger code where you might do more than counting (`defaultdict(list)`, `defaultdict(set)`). Use it when you want defaultdict semantics for *something else* in the same code, or when you want to chain operations on `counts` (`counts["key"] += 1; counts["key"] *= 2`).


**Pattern C (Counter).** The most Pythonic for the specific case of counting. Adds `.most_common()`, supports arithmetic between Counters (addition, subtraction, intersection, union), zero-defaults for missing keys when read. The right answer for "I want word frequencies and I might want the top N." Use it whenever the operation is fundamentally a histogram.


*Wrong cases.* Pattern A is not wrong; it is verbose. Pattern B is wrong if you want `counts["missing_key"]` to *not* create a zero entry as a side effect (it will; defaultdict materializes on read). Pattern C is wrong if you need to count *unhashable* objects (Counter requires hashable keys, like any dict).


The recommendation hierarchy for counting: Counter > defaultdict(int) > plain dict, and reach for the higher-level one unless you have a specific reason not to.


**Q6.** Why is this list comprehension subtle?


```
matrix = [[0] * 3] * 3
matrix[0][0] = 99
print(matrix)
```


What does it print? What did the programmer probably intend, and what is the right way to express that intent?


**Answer:** It prints:


```
[[99, 0, 0], [99, 0, 0], [99, 0, 0]]
```


The reason: `[0] * 3` creates a list `[0, 0, 0]` (one list object). Then `[[0] * 3] * 3` does *not* create three independent lists; it creates a list containing the same inner list object three times. All three rows of `matrix` are bindings to the same list. Mutating `matrix[0][0]` mutates that one shared list, which all three "rows" point at.


The programmer probably intended a 3x3 matrix of independent zero rows. The right way:


```
matrix = [[0] * 3 for _ in range(3)]
matrix[0][0] = 99
# [[99, 0, 0], [0, 0, 0], [0, 0, 0]]
```


The list comprehension evaluates `[0] * 3` *each iteration*, producing a fresh inner list each time. Now the three rows are distinct objects, and mutating one does not affect the others.


This is the most-asked Python interview question about list literals. It reflects the deeper mental model from Chapter 2: `*` on a list of objects creates aliases, not copies. For a 1D list of immutable values (`[0] * 3`) the aliasing is invisible because integers are immutable. For nested structures, the aliasing surfaces immediately.


The Pythonic rule: *to build a list of independent mutable values, use a comprehension*. Never use `*` on a list whose elements you intend to mutate independently.


### Application Problems


**Q1.** You receive a CSV file with 500,000 rows. Each row has fields `customer_id, region, amount`. Write a function `summarize_by_region(rows) -> dict` that returns, for each region, the total amount and the number of distinct customers. Use the right standard-library tools (Counter, defaultdict, set). The function should iterate the rows exactly once. Include type hints.


**Answer:**


```
from collections import defaultdict
from typing import Iterable, NamedTuple

class Row(NamedTuple):
    customer_id: str
    region: str
    amount: float

class RegionSummary(NamedTuple):
    total_amount: float
    distinct_customers: int

def summarize_by_region(rows: Iterable[Row]) -> dict[str, RegionSummary]:
    """Return a per-region summary of total amount and distinct customer count.

    Iterates rows exactly once. O(n) time, O(regions + distinct_customers) memory.
    """
    totals: dict[str, float] = defaultdict(float)
    customers: dict[str, set[str]] = defaultdict(set)
    for row in rows:
        totals[row.region] += row.amount
        customers[row.region].add(row.customer_id)
    return {
        region: RegionSummary(
            total_amount=totals[region],
            distinct_customers=len(customers[region]),
        )
        for region in totals
    }
```


The function uses two parallel dicts during the iteration: one for running totals, one for distinct-customer sets per region. Only one pass through the data. The final dict comprehension assembles the RegionSummary objects at the end.


**AI sub-question.** Ask Claude: *"Write a Python function that summarizes 500K rows by region. Each row has customer_id, region, amount. The summary should give total amount and distinct customer count per region. Use only one pass through the data. Use defaultdict(float) for totals, defaultdict(set) for customers. Return a dict[str, RegionSummary] where RegionSummary is a NamedTuple."* Verify: (1) single pass through the data (one `for row in rows:` loop); (2) `defaultdict(set)` for distinct customer tracking; (3) the type hints are correct (`dict[str, RegionSummary]`, not `Dict[str, RegionSummary]` unless on Python &#x3C;3.9); (4) the function does not iterate `rows` twice (a common AI mistake is computing totals in one pass and customer counts in another).


**Q2.** Mateo has a list of climate observations: `[Observation(station, timestamp, fwi, confidence), ...]`. He wants the *most recent* observation per station. Write a Pythonic function that returns a dict mapping `station -> Observation`, where each value is the observation with the largest timestamp for that station. The list is not sorted in any particular order. Include a docstring.


**Answer:**


```
from typing import Iterable

def most_recent_per_station(
    observations: Iterable["Observation"],
) -> dict[str, "Observation"]:
    """Return the observation with the largest timestamp for each station.

    Linear scan; ties are broken in favor of the later-seen observation in the input.
    """
    result: dict[str, Observation] = {}
    for obs in observations:
        prev = result.get(obs.station_id)
        if prev is None or obs.timestamp > prev.timestamp:
            result[obs.station_id] = obs
    return result
```


Notes:


- One pass through the data. O(n) time.
- `result.get(key)` returns None for absent keys without raising; we check explicitly. We could also use a defaultdict with a sentinel, but the explicit get-and-compare is clearest here.
- Tie-breaking: if two observations for the same station share the same timestamp, the *later* one in the input wins, because we only update when strictly greater.


An alternative using `max` with `key`:


```
from itertools import groupby

def most_recent_per_station(observations):
    sorted_obs = sorted(observations, key=lambda o: o.station_id)
    return {
        station: max(group, key=lambda o: o.timestamp)
        for station, group in groupby(sorted_obs, key=lambda o: o.station_id)
    }
```


This sorts first (O(n log n)), then groups by station, then takes the max within each group. Cleaner declarative style but slower than the linear-scan version. For Mateo's 200K observations, both are fine; for 200M, the linear-scan version is preferable.


**AI sub-question.** *"I have a list of observations with fields station_id, timestamp, fwi. I want a dict mapping station_id -> the observation with the most recent timestamp for that station. Write the function in Pythonic style. One pass through the data. Include type hints."* Verify: (1) one pass (single for-loop); (2) comparison uses `>` so the most recent wins, not `>=` which gives surprising behavior; (3) the function handles an empty input gracefully (returns an empty dict, no exception).


**Q3.** Build a function `top_k_frequent(items: list[T], k: int) -> list[T]` that returns the *k* most frequent items in the input list, in descending order of frequency. If items tie in frequency, return them in any order. Use `Counter` and `most_common`. Then write a small test that demonstrates the function on a non-trivial input.


**Answer:**


```
from collections import Counter
from typing import TypeVar

T = TypeVar("T")

def top_k_frequent(items: list[T], k: int) -> list[T]:
    """Return the k most frequent items, descending by frequency."""
    return [item for item, _count in Counter(items).most_common(k)]


def test_top_k_frequent():
    """Smoke test of top_k_frequent."""
    items = ["apple", "banana", "apple", "cherry", "banana", "apple", "cherry", "cherry", "apple"]
    # apple appears 4 times, cherry 3 times, banana 2 times.
    assert top_k_frequent(items, 2) == ["apple", "cherry"]
    assert top_k_frequent(items, 1) == ["apple"]
    assert top_k_frequent(items, 5) == ["apple", "cherry", "banana"]   # only 3 distinct
    assert top_k_frequent([], 3) == []
    assert top_k_frequent(["one"], 2) == ["one"]
```


The function is a one-liner because `Counter.most_common(k)` does most of the work, returning a list of `(item, count)` tuples in descending count order. We extract the items with a list comprehension.


The test covers normal cases, requesting more than available distinct items, the empty input, and the single-element edge case.


**AI sub-question.** *"Write top_k_frequent(items, k) using Counter.most_common. Include a pytest test that checks (a) ordering by frequency descending, (b) ties broken arbitrarily but the result still contains the right items, (c) k larger than the number of distinct items, (d) empty input."* Verify: (1) function uses Counter, not manual counting; (2) returns a list, not the Counter or the (item, count) tuples; (3) the test covers the empty-input case (an LLM often forgets edge cases).


**Q4.** A dataclass `@dataclass(frozen=True)` is hashable; a regular `@dataclass` is not. Demonstrate this with a 20-line snippet that defines both, shows that one can be used in a set/dict and the other cannot, and explains in a comment why this behavior is the correct default.


**Answer:**


```
from dataclasses import dataclass


@dataclass
class Mutable:
    x: int
    y: int


@dataclass(frozen=True)
class Immutable:
    x: int
    y: int


# Immutable works in a set:
points = {Immutable(1, 2), Immutable(3, 4), Immutable(1, 2)}
print(points)
# {Immutable(x=1, y=2), Immutable(x=3, y=4)}  -- duplicates deduplicated

# Mutable cannot:
try:
    bad = {Mutable(1, 2)}
except TypeError as e:
    print(f"as expected: {e}")
# as expected: unhashable type: 'Mutable'


# Why: a hashable object's hash must be stable over its lifetime, because dicts
# and sets cache the hash at insertion. A mutable dataclass can have its fields
# mutated, which would change a content-based hash and break the dict/set's
# invariants. Python's @dataclass enforces this: frozen=True implies hashable
# (the auto-generated __hash__ is content-based); frozen=False implies
# unhashable (auto-__eq__ is generated, but auto-__hash__ is set to None).
```


The behavior is the correct default because the alternative (mutable + hashable) silently corrupts any container the object is placed in the moment the object is mutated. Forcing a deliberate choice (`frozen=True` if you want both) catches the inconsistency at definition time, which is much earlier than the bug would otherwise surface.


**AI sub-question.** *"Demonstrate the dataclass hashability rules: a regular dataclass is unhashable, a frozen dataclass is hashable. Show both in a Python snippet, include the TypeError that gets raised, and add a comment explaining the design choice."* Verify: the response (1) uses the `frozen=True` parameter, not a manual `__hash__` override; (2) actually raises and catches the TypeError to demonstrate; (3) explains the *reason* (mutability vs hash-stability invariant), not just the rule.


### Think Deeper


**Q1.** Python's dict guarantees insertion order since 3.7. Argue (a) that this was a good language change, and (b) that it was a mistake. Which view do you hold and why? Consider the impact on portability, on documentation expectations, and on Python's relationship to its own history.


**Answer:**


**(a) Good change.** The change reflects what users had wanted for decades. Programmers consistently *expected* dicts to preserve insertion order because almost every other ordered data structure does, and writing `OrderedDict` everywhere felt like ceremony for what should be the default. The change matched a CPython implementation detail (since 3.6, the compact dict implementation incidentally preserved insertion order), and so promoting it from "implementation detail" to "language guarantee" cost almost nothing. It eliminated a class of confusing bugs (sort the items, build a dict, the dict reorders them, the output is wrong) and made several modern idioms (`dict.fromkeys(iterable)` as ordered deduplication; preserving JSON object ordering for round-trips) work cleanly.


**(b) Mistake.** A dict is conceptually an unordered associative array. Adding an ordering guarantee makes the type more complex than its abstraction needs to be, and the guarantee constrains future implementations. Alternative implementations (PyPy, MicroPython, the not-yet-finalized free-threaded CPython) must now preserve the guarantee even if their natural representation would not. Programs that *rely* on the guarantee in subtle ways (sometimes intentionally, sometimes by accident) become harder to port. The change also blurred the conceptual boundary between dict and OrderedDict, which once had clear separate identities. Now `OrderedDict` is mostly redundant, and its remaining utilities (`move_to_end`, equality-considers-order) are rarely needed.


**(c) Held view.** The change was good. The cost of "future implementations must preserve order" is small compared to the benefit of "all working programmers can rely on this universally-expected behavior." The blurring of dict-vs-OrderedDict is real but minor; OrderedDict survives for its specialized features. The conceptual purity argument loses to the practicality argument: dicts in real Python code are almost always used with caller-aware order in mind (JSON serialization, kwarg ordering, configuration files), and pretending otherwise was a fiction. PEP 20's "practicality beats purity" applies. The change is one of the small Python language decisions that improved the language without breaking anyone's code.


**Q2.** You are designing a fresh new collection class for a numerical library. It must store a fixed-size collection of homogeneous numeric values with named fields. Argue for and against three possible design approaches: (a) `NamedTuple`, (b) `@dataclass(frozen=True, slots=True)`, (c) a plain `tuple` with documentation. Then state your preferred design and why.


**Answer:**


**(a) NamedTuple.** Pros: minimal, immutable, hashable, indexable like a tuple, named fields, pickle-friendly. Cons: cannot easily add methods (you can, but it's awkward); inheritance is unusual; type hint support is good but slightly less expressive than dataclass.


**(b) @dataclass(frozen=True, slots=True).** Pros: more flexible than NamedTuple (custom methods, post-init validation, more decoration options), `slots=True` gives the same memory-efficient layout as NamedTuple, frozen=True gives immutability and hashability. Cons: not indexable by position (which may not matter for a numerical record but is occasionally useful), slightly heavier syntax. Cleanest 2026 stance.


**(c) Plain tuple with documentation.** Pros: zero ceremony, maximum compatibility, no class definition required. Cons: positional access (`x[0]` for latitude) instead of named (`x.latitude`); no type information accessible at runtime; no auto-repr; no auto-equality semantics beyond tuple's default. Acceptable for ad-hoc code; below the threshold for production.


**Preferred design.** For a fresh numerical library in 2026, `@dataclass(frozen=True, slots=True)` is the right choice. It captures all the benefits of NamedTuple (immutability, hashability, named fields, efficient memory) while supporting the extensibility you will eventually want (custom methods like `to_dict()`, `__add__` for vector arithmetic, post-init validation for invariants like positive radius). The small syntactic overhead is paid once at definition; the flexibility is permanent. NamedTuple is acceptable for simpler cases or for backward compatibility with older Python; plain tuple is acceptable for throwaway scripts but not for a library boundary.


**Q3.** Imagine a Python version where `dict` was *not* the only key-value type, and the language had a distinct *ordered map* type (like Java's LinkedHashMap) for cases where order matters. How would this affect (a) idiomatic Python, (b) the migration burden when reading code from before the split, and (c) the language's stated philosophy of "one obvious way"? Argue whether such a split would be a net improvement or a regression.


**Answer:**


**(a) Idiomatic Python.** The split would force programmers to choose between dict (unordered, slightly faster, lower memory) and OrderedMap (insertion-ordered, slightly slower, slightly more memory) at every key-value usage site. For most code this is a useless choice: programmers don't think about whether ordering matters until it bites them, and the cost of "always use OrderedMap to be safe" is small but nonzero. The community would gradually settle on "use OrderedMap for I/O boundaries (JSON, configs, anywhere ordering visible to humans) and dict for internal lookup." This is exactly the *current* split between dict (unordered concept, ordered implementation) and OrderedDict (the explicit-ordering type), and the community settled on "just use dict" because the implementation handled both.


**(b) Migration.** Reading old code from before the split would be confusing because every `dict` literal would have been written under the assumption of ordering preservation since 3.7, which would now be split apart. Migration would require classifying every dict use as "needs ordering" or "does not," with the safe-but-wasteful default being "OrderedMap." Total churn for marginal benefit.


**(c) Philosophy.** "One obvious way to do it" works against the split. The 3.7 decision was to make dict universally do the obvious thing (preserve order), unifying the two types' practical use. Splitting back into two types would expand the language's surface area for a benefit (implementation flexibility) most users do not care about.


**Net assessment.** A regression. Python made the right call. The single dict type with ordering guarantees is simpler, more uniform, and aligns with what working programmers expect. The implementation-flexibility argument (a hypothetical future Python that wants to use a faster unordered hash table for internal-only dicts) is real but small; even if it were genuinely valuable, the right response would be a private implementation detail (a fast-path heuristic in CPython for dicts that are observably unused-after-mutation), not a language-level type split.


**Q4.** *Redesign exercise.* Imagine a hypothetical Python where the language has *only one* general-purpose collection type, and you must choose: `list`, `tuple`, `dict`, or `set`. The chosen type has to absorb the use cases of the discarded three (with whatever ergonomic loss results). Pick one, defend it, and describe (a) which discarded use cases survive most cleanly in your chosen type, and (b) which become genuinely awkward and how working programmers would route around them. This is a thought experiment about which container is most *foundational*, not which is most *convenient*.


**Answer (model exemplar):**


**`dict`** is the right choice — it is the most foundational of the four because each of the others can be encoded into it cleanly, and Python itself is *literally built on* dicts (every namespace, every class's attributes, every module's globals).


*Surviving use cases.* The `list` use case becomes "dict with integer keys 0..n-1"; iteration order is preserved (3.7+); positional access is `d[i]`; append is `d[len(d)] = x`. Slightly verbose but mechanical. The `set` use case becomes "dict mapping each unique element to a sentinel" — which is exactly what `set` is implemented as in CPython today (a stripped-down dict); `set([1,2,3])` becomes `{1: None, 2: None, 3: None}` with identical algorithmic complexity. The `tuple` use case (immutable record) becomes "frozen dict with named keys" — losing positional unpacking but gaining named access, which is usually what you want anyway.


*Awkward use cases.* (1) Hashability: dict is unhashable; the substitute (`frozendict` or `tuple(sorted(d.items()))`) is clunky, and you'd lose the easy "set of records" pattern. (2) Type signatures: `dict[int, T]` for a list-shaped use reads more cluttered than `list[T]`. (3) Mathematics: tuples as ordered pairs (`(x, y)` for points) become `{"x": ..., "y": ...}` — verbose; readers would build a NamedDict shorthand. (4) Performance: list's contiguous-memory layout means iteration cache-locality; dict's hash-table layout sacrifices some of that for O(1) lookup. For huge dense sequences (NumPy arrays etc.), the language would need an escape hatch.


The deeper point: dict is *foundational* not because it's the easiest, but because the associative structure (key → value) subsumes the positional (key = int), the set (value = ignored), and the record (key = name) as special cases. Python's actual choice to have all four reflects ergonomic specialization on top of that conceptual foundation. The thought experiment surfaces what Python *would* feel like with the four collapsed into one — verbose but workable, because dict is genuinely that general.


---


## Chapter Summary


The four workhorses, list, tuple, dict, set, are the bedrock of Python data structures. Each has a clear specialty: lists for ordered mutable sequences, tuples for immutable records, dicts for key-value lookup, sets for uniqueness and membership. Choosing well is a matter of asking what you need (order? mutability? lookup? uniqueness?) and reaching for the right tool.


The `collections` module extends these with Counter (frequency counting), defaultdict (auto-creating missing keys), deque (fast queue/stack at both ends), and NamedTuple (lightweight immutable records). Each is a small, well-targeted upgrade over a manual pattern that working programmers used to write by hand.


The modern containers, dataclass and TypedDict, replace much of what previously required custom classes or untyped dicts. Chapter 7 develops them fully; for now, recognize that they are the 2026 defaults for "structured data."


Comprehensions are Python's gift for collection-building expressions. List, dict, and set comprehensions all share the same pattern, all read as the operation they perform, and all compose cleanly into idiomatic code.


We saw Mateo's wildfire-load code, which exercised most of this chapter's tools in a single ~20-line function. We saw the AI-collaboration prompt-comparison: vague prompts produce O(n^2) code; specific prompts that name the right collection produce linear-time code.


Chapter 5.5 is dedicated entirely to dictionaries, the most-leveraged of the four workhorses, in the style of Raymond Hettinger's PyCon talks: each section ends in a lightbulb moment.

© Socratopia — socratopia.app← PreviousChapter 5.5: Dictionaries — Python's Secret WeaponNext →Control Flow, Functions, and Functional Python•*Mateo's pipeline runs on dicts; an AI-generated one shipped a hidden ordering bug. Want to draft a quick dict-review checklist together before we move on to control flow?

Download FreeSocratopia · No reading required · No language barrier