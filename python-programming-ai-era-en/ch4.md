# Chapter 4: Numbers, Strings, Bytes, and the Built-in Types


In 2007, an engineer at a major search engine discovered that one of their internal tools had been quietly reporting wrong currency conversions for several months. The bug was traced to a single line of code: `total = sum(0.1 for _ in range(items))`. The sum of three hundred 0.1's, in IEEE-754 binary floating point, is not 30.0. It is 29.999999999999957. Most of the downstream code rounded this to two decimal places and the bug was invisible. One particular financial-reporting path used `int(total)` to truncate, and the difference between 30 and 29 (1 USD, accumulated across millions of items) showed up in an auditor's spreadsheet.


This chapter is about the boring types that everyone thinks they know: integers, floats, booleans, strings, and bytes. These are the parts of Python that look most like every other language and behave most differently when you press on them. The bug above is a *float* bug, the kind every working programmer has hit, and avoiding it is a matter of knowing one fact (Python floats are IEEE-754 doubles, with the consequences that implies) and one library (`decimal` for cases where exact decimal arithmetic matters).


We will also disentangle the eternal `bytes` vs `str` confusion, which is the cause of a substantial fraction of all production Python errors, and we will get f-strings up to 2026 strength so you write them well. Along the way we will address how working programmers actually use these types in real codebases, what LLMs occasionally get wrong with them, and how the standard library helps you when the built-ins are not enough.


## 4.1 Integers: Arbitrary Precision Is a Feature


Python integers are *arbitrary precision*. Unlike C or Java, where an `int` is 32 bits (or 64) and wraps around or overflows when you exceed its range, a Python `int` can grow to whatever size it needs. There is no `INT_MAX`. There is no overflow.


```
>>> 2 ** 1000
10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376
```


The integer 2 to the thousandth power, computed exactly, in microseconds, with no special syntax. For most working programmers this is invisible until you need it; the moment you need it (cryptography, combinatorics, certain statistics, parsing very-big-int APIs from blockchains), Python is the easy answer.


The cost: arithmetic on big integers is slower than on machine-word integers, because the operations are implemented with multi-precision routines rather than mapped to native CPU instructions. For small integers (those that fit in a machine word) CPython is clever enough to use a fast path. For genuinely large integers you pay for what you use, but you can always use them.


The implementation switched in Python 3.11 from a "always use multi-precision" approach to a "small integers use a single-machine-word representation, large integers spill to multi-precision" approach. The change was invisible at the language level (`2 ** 1000` still works) but made common integer arithmetic about 20-30% faster. The kind of detail a working programmer should know exists but does not need to think about.


A few subtleties.


**True division returns a float.** `7 / 2` is `3.5`, not `3`. Floor division `7 // 2` returns `3`. Floor division of two integers returns an integer; floor division of two floats returns a float (`7.0 // 2.0` is `3.0`). Most languages use the operator that maps to the CPU's integer-division instruction; Python's design chose to make `/` always-true-divide because that is what most working programmers actually want.


**`bool` is a subclass of `int`.** `True` is `1`, `False` is `0`. You can add them: `sum([True, False, True, True]) == 3`. This is sometimes useful (counting truthy values in a list) and sometimes confusing (a function that returns a bool can be passed to something that adds it, and the result is technically valid). The pattern is occasional but legitimate Python.


**Integers are immutable.** `x = 5; x += 1` does not modify the integer 5; it rebinds `x` to the integer 6. This was the foundation of Chapter 2's mental model.


## 4.2 Floats: IEEE-754 and Its Sharp Edges


Python's `float` type is the IEEE-754 double-precision (64-bit) binary floating-point format used by essentially every modern language. The format trades exact decimal representation for fast hardware-supported arithmetic over a huge range. The trade is the right one for the vast majority of numerical work; the sharp edges, when you hit them, are real.


The classic example:


```
>>> 0.1 + 0.2
0.30000000000000004
>>> 0.1 + 0.2 == 0.3
False
```


This is not a Python bug. It is a property of binary floating-point. The decimal number 0.1 cannot be exactly represented in binary, just as 1/3 cannot be exactly represented in decimal. The closest binary fraction is 0.1000000000000000055511151231257827021181583404541015625. The same approximation applies to 0.2 and 0.3. The sum of the first two approximations is not equal to the approximation of the third.


What working programmers need to know, in priority order.


**Never compare floats with `==`.** Use a tolerance:


```
import math
math.isclose(0.1 + 0.2, 0.3)        # True
math.isclose(a, b, rel_tol=1e-9)    # tighten or loosen as needed
```


`math.isclose` is in the standard library since 3.5 and handles both relative and absolute tolerance. For comparing arrays of floats (in NumPy code), `numpy.allclose` is the analog.


**Money is not a float.** If you are computing currency, taxes, interest, or anything where every cent matters, use `decimal.Decimal`. The `decimal` module provides exact decimal arithmetic with configurable precision:


```
from decimal import Decimal
Decimal("0.1") + Decimal("0.2")        # Decimal('0.3'), exactly
```


The catch: `Decimal(0.1)` (from a float) gives you the *binary approximation*. You must construct from strings if you want exact decimal values.


**Float-comparison NaN is weird.** `float("nan") == float("nan")` is False. This is by design (a NaN compares unequal to everything, including itself), but it surprises every programmer once. The test for NaN is `math.isnan(x)`, not `x == math.nan`.


**Infinity exists.** `float("inf")`, `float("-inf")`, and arithmetic with them generally does what you would expect. Division by zero on floats returns `inf` or `-inf` (or NaN for `0.0 / 0.0`), not an exception. Division by zero on integers raises `ZeroDivisionError`. Surprising but consistent with the underlying numeric representations.


**Precision.** A 64-bit float has about 15-17 significant decimal digits of precision. Computations that need more (high-precision physics simulations, certain financial computations beyond cent-level) need `decimal` or a library like `mpmath`.


The book's stance: use `float` for almost everything numeric, switch to `decimal` when you are doing money, and remember `math.isclose` for equality. NumPy's `float64` is the same IEEE-754 format and inherits the same sharp edges.


## 4.3 Strings: Unicode by Default


Python's `str` type is, since Python 3, a sequence of Unicode codepoints. This is a major change from Python 2, where `str` was bytes and `unicode` was a separate type. The Python 3 change was painful (the 2-to-3 migration took years) and correct.


What "Unicode codepoint" means: every character a human might want to type, including Latin letters, accents, Chinese characters, emoji, mathematical symbols, ancient scripts, and a long tail of edge cases, has been assigned a unique integer called a *codepoint* by the Unicode Consortium. Python strings store sequences of these codepoints. The codepoint for `A` is 65. The codepoint for the heart emoji is 0x2764. The codepoint for the Chinese character 中 is 0x4E2D.


You can get the codepoint with `ord()` and the character with `chr()`:


```
>>> ord("A")
65
>>> chr(0x2764)
'❤'
>>> ord("中")
20013
```


Strings are *iterable* over codepoints:


```
>>> for c in "héllo":
...     print(repr(c), ord(c))
'h' 104
'é' 233
'l' 108
'l' 108
'o' 111
```


The string has five characters (codepoints), one of which is 'é' with codepoint 233.


This is *not* how things look at the byte level. The byte-level encoding of `"héllo"` depends on the encoding used. In UTF-8, the most common encoding for text on the modern web and Unix-derived systems:


```
>>> "héllo".encode("utf-8")
b'h\xc3\xa9llo'
```


The character 'é' takes two bytes (`\xc3\xa9`) in UTF-8. The other characters are single bytes (ASCII). Total: six bytes for a five-codepoint string. This is why `len(s)` and `len(s.encode("utf-8"))` can give different answers, and why misunderstanding this distinction is a constant source of bugs.


### The bytes-vs-str eternal confusion


The single most common Python 2-to-3 migration bug was `bytes` and `str` being confused. Python 3 makes them strictly separate: you cannot concatenate them, you cannot pass one where the other is expected, and you must encode (str → bytes) or decode (bytes → str) explicitly. The strictness is the cure for the confusion; once you absorb the discipline, the bugs disappear.


Rules of thumb.


**Text that humans read is `str`.** Filenames, log messages, user input, JSON contents (before they hit the wire), HTML, Python source code: all `str`.


**Bytes that go over a wire or to a disk are `bytes`.** Network packets, file contents (at the byte level), cryptographic hashes, compressed data, binary protocols: all `bytes`.


**The conversion is `str.encode(encoding)` and `bytes.decode(encoding)`.** The encoding parameter defaults to `"utf-8"` in modern Python; explicitly state it when you read or write to be safe:


```
text = "hello, world"
data = text.encode("utf-8")          # str -> bytes
text_back = data.decode("utf-8")     # bytes -> str
```


**File opening defaults vary.** `open("foo.txt")` opens in text mode and returns `str`; `open("foo.txt", "rb")` opens in binary mode and returns `bytes`. Use `"rb"` and `"wb"` when reading or writing binary content (images, archives, compiled data). Use `"r"` and `"w"` (the default) for text, and explicitly specify the encoding:


```
with open("config.json", "r", encoding="utf-8") as f:
    text = f.read()
```


Defaulting to UTF-8 explicitly is good hygiene; the OS-default encoding has caused production bugs in many places, especially on Windows where it might be cp1252.


**Network and HTTP APIs return bytes; you decode them.** When `httpx` or `requests` returns a response, `response.text` is the decoded string (using the encoding the server advertised, or a guess); `response.content` is the raw bytes. For JSON, the libraries provide `response.json()` which decodes UTF-8 and parses.


The 2026 Python community uses these conventions consistently. LLMs in 2026 also generally get this right, but occasionally produce code that decodes bytes that were never encoded, or that calls `.encode()` on something that is already bytes. The classic error message is:


```
AttributeError: 'bytes' object has no attribute 'encode'
TypeError: a bytes-like object is required, not 'str'
```


When you see these, you have crossed the str/bytes boundary in the wrong direction. The fix is to consciously trace which side of the boundary your data is on.


## 4.4 f-strings: The 2026 Default


Of the four string-formatting styles in Python, f-strings (PEP 498, Python 3.6+) are the modern default. They are concise, fast, support arbitrary expressions inside the braces, and as of Python 3.8 they can self-document with `=`:


```
>>> name = "Aiyana"
>>> count = 42
>>> f"{name} has {count} records"
'Aiyana has 42 records'
>>> f"{name=} {count=}"             # self-documenting (3.8+)
"name='Aiyana' count=42"
```


The expression inside the braces can be arbitrarily complex:


```
>>> items = [1, 2, 3, 4, 5]
>>> f"sum: {sum(items)}, mean: {sum(items)/len(items):.2f}"
'sum: 15, mean: 3.00'
```


The colon introduces a format spec: `:.2f` means "fixed-point with two decimals." The format specs are inherited from the `.format()` method and are the same ones that always worked:


```
>>> f"{3.14159:.3f}"          # '3.142'
>>> f"{1000000:,}"            # '1,000,000'  (thousands separator)
>>> f"{0.95:.0%}"             # '95%'        (percentage)
>>> f"{'hello':&#x3C;10}|"         # 'hello     |' (left-align, width 10)
>>> f"{'hello':>10}|"         # '     hello|' (right-align)
>>> f"{'hello':^10}|"         # '  hello   |' (center)
>>> f"{42:08b}"               # '00101010'   (binary, zero-padded to 8)
>>> f"{255:#x}"               # '0xff'       (hex with prefix)
```


A few less-known f-string features.


**Conversions before the format.** `!r` calls `repr`, `!s` calls `str` (the default), `!a` calls `ascii`:


```
>>> s = "hello\nworld"
>>> f"{s}"      # 'hello\nworld'  (literal newline)
>>> f"{s!r}"    # "'hello\\nworld'"  (repr; useful for debugging)
```


**Nested f-strings.** You can use f-strings inside f-strings:


```
>>> w = 10
>>> f"{'x':>{w}}"        # '         x'  (right-align in width determined by `w`)
```


**3.12+ relaxed quoting.** Before 3.12, you could not use the same quote type inside an f-string as the one delimiting it. Since 3.12 you can:


```
>>> f"key {d["name"]}"   # works in 3.12+
```


The legacy formatting styles are still in the language and you will see them in old code:


```
"%s has %d records" % (name, count)        # %-formatting (C-style)
"{} has {} records".format(name, count)    # str.format
```


For new code, use f-strings. For old code, leave the existing style unless you have reason to refactor. Mixing styles within one project is a small ugliness; mixing them within one function is worse and worth fixing if you are already in the file.


## 4.5 Common String Operations


The `str` type has a rich set of methods. A working programmer learns most of them by osmosis. Here is a quick tour of the ones that come up daily.


**Splitting and joining.**


```
"a,b,c".split(",")            # ['a', 'b', 'c']
" hello world ".split()       # ['hello', 'world']  (split on any whitespace)
",".join(["a", "b", "c"])     # 'a,b,c'
```


The `join` method is on the *separator*, not the list. This reads oddly the first time and naturally after that.


**Stripping.**


```
"  hello  ".strip()           # 'hello'
"  hello  ".lstrip()          # 'hello  '
"  hello  ".rstrip()          # '  hello'
"https://x.com/".rstrip("/")  # 'https://x.com'
```


**Searching.**


```
"hello world".find("world")     # 6
"hello world".find("missing")   # -1 (not found, no exception)
"hello world".index("world")    # 6
"hello world".index("missing")  # raises ValueError
"hello world".startswith("hello")  # True
"hello world".endswith("rld")      # True
```


`find` returns -1 on not found; `index` raises. Use whichever fits your error model.


**Case operations.**


```
"Hello".lower()       # 'hello'
"Hello".upper()       # 'HELLO'
"hello world".title() # 'Hello World'
"Hello".casefold()    # 'hello' (more aggressive than lower for Unicode)
```


`casefold` is the right answer for case-insensitive comparison of non-English text. German `ß` lowercases to `ß` but casefolds to `ss`. For Turkish, `İ` casefolds to lowercase `i` with combining dot. For most code that does case-insensitive comparison, prefer `s.casefold() == t.casefold()` over `s.lower() == t.lower()`.


**Replacement.**


```
"hello world".replace("world", "Python")    # 'hello Python'
"aaa".replace("a", "b")                     # 'bbb'
"aaaa".replace("aa", "b")                   # 'bb'  (non-overlapping)
```


For more complex replacement, use the `re` module (Chapter 14 covers regular expressions in depth).


**Type checks.**


```
"abc123".isalnum()    # True
"abc".isalpha()       # True
"123".isdigit()       # True
"  ".isspace()        # True
"hello".islower()     # True
```


These all behave reasonably for ASCII; for non-ASCII strings they may surprise you. `"3½".isdigit()` is False (½ is not a digit in the Unicode sense, although it is a "numeric" character). When in doubt, test the specific Unicode classification you care about, or just use a regex.


## 4.6 The Numeric Tower and Implicit Conversions


Python's built-in numeric types form a "tower" in which each higher type subsumes the lower:


```
int -> float -> complex
```


`5` is an int; `5.0` is a float; `5+0j` is complex. Arithmetic mixing types promotes to the higher type:


```
1 + 1.0     # 2.0 (float)
1.0 + 1j    # (1+1j) (complex)
True + 2    # 3 (bool subclasses int; treated as 1)
```


Python does *not* implicitly convert strings to numbers:


```
"5" + 3        # TypeError: can only concatenate str (not "int") to str
"5" * 3        # 'fivefive...wait no it's '555' (string repetition)
```


The second example is a deliberate design choice: `"abc" * 3` is `"abcabcabc"`. The `*` operator on strings is repetition, not multiplication. This is occasionally useful and rarely confusing once you know it.


The `decimal.Decimal` and `fractions.Fraction` types stand outside the numeric tower and do *not* mix freely with floats:


```
from decimal import Decimal
Decimal("1.1") + 1.1   # TypeError
Decimal("1.1") + 1     # Decimal('2.1')  (int is OK)
Decimal("1.1") + Decimal("1.1")   # Decimal('2.2')
```


The rationale: mixing Decimal with float would silently introduce binary-floating-point inaccuracy into a context where exactness was the point. Python forces you to convert explicitly:


```
Decimal("1.1") + Decimal(str(1.1))   # Decimal('2.2'), but `str(1.1)` is '1.1' (good)
Decimal("1.1") + Decimal(1.1)        # Decimal('2.20000...') (the float's binary approximation)
```


If you need to convert a float to Decimal exactly (including the binary approximation), `Decimal(1.1)` does it. If you want the "intended" decimal value, build the Decimal from a string. Mixing these is one of the genuine sharp edges of the type.


## 4.7 AI Collaboration Sidebar: Prompt Comparison


This chapter's sidebar is in the *prompt comparison* format. We give the same task to Claude, two different ways, and look at the outputs side by side.


**Task:** Write a Python function that parses a string of comma-separated numbers (which may contain whitespace and may be empty) and returns the sum, ignoring entries that are not valid numbers.


**Prompt A (vague):**


> "Write a Python function to sum a comma-separated string of numbers."


A model's likely output (paraphrased):


```
def sum_csv(s):
    return sum(int(x) for x in s.split(","))
```


This works for `"1,2,3"`. It fails on `"1, 2, 3"` (whitespace), `"1,2,"` (empty entry), `"1,2,abc"` (non-numeric), `""` (empty string), and `"1.5,2.5"` (floats). The vague prompt produced the obvious-but-fragile version.


**Prompt B (specific):**


> "Write a Python function `sum_csv_numbers(text: str) -> float` that parses a comma-separated string and returns the sum of all numeric entries. The string may contain whitespace, may be empty, and may include entries that are not valid numbers (which should be silently skipped, not raise). The function should accept both integers and floats. Include a docstring and a couple of doctests showing the edge cases."


A specific prompt produces a more careful version:


```
def sum_csv_numbers(text: str) -> float:
    """Sum the numeric entries in a comma-separated string.

    Whitespace is ignored. Non-numeric entries are silently skipped.

    >>> sum_csv_numbers("1, 2, 3")
    6.0
    >>> sum_csv_numbers("1.5, 2.5, abc")
    4.0
    >>> sum_csv_numbers("")
    0.0
    >>> sum_csv_numbers("1,,2,")
    3.0
    """
    total = 0.0
    for entry in text.split(","):
        entry = entry.strip()
        if not entry:
            continue
        try:
            total += float(entry)
        except ValueError:
            continue
    return total
```


The diagnostic difference: vague prompts give you the *obvious* implementation, which is fine for code you are using yourself and dangerous for code you will ship. Specific prompts encode the edge cases and produce code that handles them. The skill of using LLMs well is largely the skill of writing specific prompts; the skill of *reviewing* the output is checking that the model actually addressed the specifics you stated.


A second axis: ask the model to write tests separately, then verify the implementation against the tests. This is the *test-driven LLM workflow* we develop in Chapters 16 and 27.


## 4.8 Thread C Lie Update: Version Drift on Strings


We have not yet introduced lie #2 (version drift) formally, but it shows up on strings as well as on Pydantic. LLMs occasionally generate string code using f-string syntax that was added in 3.12 (relaxed quoting), or using `:=` walrus syntax inside f-strings that needs 3.8+, in a codebase that is on 3.10. The bug manifests as a `SyntaxError` at file-load time, which is at least loud, but it forces the engineer to check Python version compatibility for every f-string.


A related drift: the `%`-format style and the `.format()` style differ in their formatting specs in small ways. Code that was originally `%`-format and got "modernized" to f-string by an LLM occasionally has subtle differences in zero-padding or alignment that the model did not preserve faithfully. The fix is to test the output against the original, not to assume the rewrite is exact.


## 4.X Exercises


### Concept Check


**Q1.** Why does this print `True`?


```
print(0.1 + 0.1 + 0.1 == 0.3)
# Actually... it prints False. Let's adjust:
import math
print(math.isclose(0.1 + 0.1 + 0.1, 0.3))
```


Explain in your own words *why* the equality fails for floats and *why* `math.isclose` succeeds. What is the function doing that the naive `==` is not?


**Answer:** `0.1` cannot be exactly represented in IEEE-754 binary floating point; the closest representable value is approximately `0.1000000000000000055511...`. When you compute `0.1 + 0.1 + 0.1`, you accumulate three of these approximations, and the rounding errors compound. The actual computed sum is approximately `0.30000000000000004`. Separately, `0.3` itself is also a binary approximation, but the rounding for `0.3` produces a different last-bit value than the sum-of-three-0.1's. So the two are *not bit-for-bit equal*, even though they are equal to within roundoff.


`math.isclose(a, b, rel_tol=1e-9, abs_tol=0.0)` does not check bit-for-bit equality. It checks whether `|a - b|` is small enough relative to the magnitudes of `a` and `b`. The default tolerance allows differences smaller than about a billionth of the larger value to count as "close." The accumulated roundoff error in 3 × 0.1 is on the order of 10^-17, well within the tolerance, so `math.isclose` returns True.


The lesson: for floats, never use `==`; use `math.isclose` or, in array contexts, `numpy.allclose`. The tolerance can be tightened or loosened depending on your numerical context.


**Q2.** What does this print?


```
>>> 1_000_000 + True
>>> "abc" * False
>>> sum([True, True, False, True])
```


Then explain *why* Python allows these expressions to type-check, and whether you would consider it good style to rely on this in production code.


**Answer:**


```
>>> 1_000_000 + True
1000001
>>> "abc" * False
''
>>> sum([True, True, False, True])
3
```


Python allows these because `bool` is a *subclass* of `int`: `True == 1` and `False == 0`, and a `bool` *is an int* in the type sense. Arithmetic that takes ints accepts bools transparently, with `True` behaving as 1 and `False` as 0. String repetition `str * int` works with bools because of the same subclass relationship.


Whether to *rely* on this in production: usually no. Mixing bools into arithmetic is occasionally useful (`sum(predicate(x) for x in items)` to count predicates that are true is a clean Pythonic idiom). But code like `"abc" * False` to produce an empty string is bad style: it works by accident of type theory and is harder to read than `"" if not flag else "abc"`. The pattern that earns its keep is `sum(bool_iter)` for counting; almost everything else is being clever for its own sake.


**Q3.** What is the difference between `s.lower()` and `s.casefold()`? Give a specific input string where the two methods produce different results, and explain why this matters for case-insensitive comparison.


**Answer:** `s.lower()` performs Unicode "lowercasing" of each character, which is a 1-to-1 codepoint mapping for most characters. `s.casefold()` performs "casefolding," which is a broader Unicode operation designed specifically for case-insensitive comparison. Casefolding may change a single codepoint into multiple, and may map certain characters to a different lowercase form than `lower` does.


Concrete example: the German sharp s, "ß":


```
"Straße".lower()      # 'straße'
"Straße".casefold()   # 'strasse'
```


`lower` leaves the ß alone (the lowercase form *is* ß). `casefold` expands it to "ss", because the uppercase form of ß has historically been "SS", and for case-insensitive comparison "STRASSE" and "Straße" should be considered the same word.


Why this matters: for case-insensitive string comparison of human-language text, *always use casefold*, never lower. If you compare `"Straße".lower() == "STRASSE".lower()`, you get `'straße' == 'strasse'`, which is False. With casefold you get `'strasse' == 'strasse'`, which is True. Similar issues arise with Turkish (`İ` vs `i`), with Greek sigma, and with various ligatures.


In English-only code the difference is invisible. In code that touches international names, addresses, search queries, or any user-generated content from non-English speakers, casefold is correct and lower is buggy. The frontier 2026 LLMs use casefold appropriately about half the time; the other half they still default to lower, which is a small thing to catch in code review.


**Q4.** This code does not work. Why?


```
data = "héllo".encode("ascii")
```


What does it do instead, and what is the right way to handle the situation if you must produce ASCII bytes from a string that may contain non-ASCII characters?


**Answer:** It raises `UnicodeEncodeError: 'ascii' codec can't encode character '\xe9' in position 1: ordinal not in range(128)`. ASCII can only represent codepoints 0-127; the character 'é' is codepoint 233, outside that range. The encoding step refuses to produce ambiguous or lossy bytes.


The right way to handle the situation depends on what you actually want:


1. **You want UTF-8 bytes** (the modern default for almost everything): `"héllo".encode("utf-8")` produces `b'h\xc3\xa9llo'`. This is what you almost always want.


2. **You want ASCII bytes and you must approximate non-ASCII**: use the `errors` parameter:


- `Decimal(string)` is the correct construction for *user-provided* or *literally-intended* decimal values: currency amounts in a config file, prices entered by a user, monetary literals in your code. Use this for almost all Decimal usage.
- `Decimal(float)` is correct when you genuinely want to inspect or carry forward the exact binary value of a float that already exists. This is rare. It is useful for debugging ("what is the *actual* IEEE-754 value of this float?"), for certain numerical-analysis tasks, and for converting from a float to Decimal *with full fidelity* (no rounding to nearby decimals).


The trap: a programmer who knows that `Decimal` is "exact" but does not know the construction-from-float caveat writes `Decimal(some_float_variable)` and gets the float's binary approximation as a Decimal, then is confused that the arithmetic does not match their expectation. The pattern is occasionally emitted by LLMs that have absorbed the "use Decimal for money" rule but not the "construct from strings" sub-rule. Catch it in review by checking that the Decimal constructor is being given a string or an int, not a float.


### Application Problems


**Q1.** Write a function `format_filesize(bytes_count: int) -> str` that takes an integer number of bytes and returns a human-readable string like `"1.5 KB"`, `"2.3 MB"`, `"4.7 GB"`. Use 1024-based units (KB, MB, GB, TB, PB). Show two decimal places. The function should handle the edge cases of 0 bytes and very small byte counts (&#x3C; 1 KB) by returning `"512 B"`-style output. Include a docstring with doctests.


**Answer:**


```
def format_filesize(bytes_count: int) -> str:
    """Return a human-readable filesize string with 1024-based units.

    >>> format_filesize(0)
    '0 B'
    >>> format_filesize(512)
    '512 B'
    >>> format_filesize(1024)
    '1.00 KB'
    >>> format_filesize(1536)
    '1.50 KB'
    >>> format_filesize(1024 ** 3)
    '1.00 GB'
    >>> format_filesize(int(1.5 * 1024 ** 4))
    '1.50 TB'
    """
    if bytes_count &#x3C; 1024:
        return f"{bytes_count} B"
    units = ["KB", "MB", "GB", "TB", "PB"]
    size = bytes_count / 1024
    for unit in units:
        if size &#x3C; 1024 or unit == units[-1]:
            return f"{size:.2f} {unit}"
        size /= 1024
    return f"{size:.2f} PB"   # unreachable, but satisfies the type checker
```


The function divides by 1024 repeatedly until it falls below 1024 (or reaches PB, the largest unit). The output uses an f-string with `:.2f` format spec for two decimal places.


**AI sub-question.** Ask Claude: *"Write a Python function format_filesize that converts a byte count to a human-readable string using 1024-based units. Two decimal places. Use f-strings. Include doctests. Handle the case of &#x3C; 1024 bytes by returning the byte count with B as the unit and no decimals."* Verify: (1) the function uses 1024, not 1000, as the divisor (LLMs sometimes use SI units, dividing by 1000); (2) the doctests are correct and runnable; (3) the function handles 0 bytes without a divide-by-zero or other surprise; (4) f-string format spec is correctly specified.


**Q2.** A colleague writes the following function to compute a discount:


```
def apply_discount(price: float, discount_pct: float) -> float:
    return price * (1 - discount_pct / 100)
```


For typical inputs this works, but a customer reports that `apply_discount(100.00, 10.00)` returned `90.00` (correct), while `apply_discount(0.10, 10.00)` returned `0.09000000000000001` (instead of `0.09`). What is the bug, what is the fix, and what tradeoffs does the fix have? Show before/after code.


**Answer:** The "bug" is not really a bug; it is the inherent imprecision of binary floating-point arithmetic. `0.10 * 0.9 == 0.09` is False because `0.10` and `0.09` cannot be exactly represented in binary, and the product accumulates a tiny rounding error.


For most use cases (displaying a price to a user, comparing approximately), this is invisible: rounding the result to two decimals for display gives `0.09`, which is what the user expects. The bug becomes visible when:


- The result is stored or logged at full precision and the slightly-off value propagates.
- The result is compared with `==` to an expected exact value.
- The result is used in further arithmetic that magnifies the error.


The fix for monetary computation is to use `decimal.Decimal`:


```
from decimal import Decimal, ROUND_HALF_UP

def apply_discount(price: Decimal, discount_pct: Decimal) -> Decimal:
    """Return price reduced by discount_pct percent, rounded to cents."""
    multiplier = Decimal("1") - (discount_pct / Decimal("100"))
    result = price * multiplier
    return result.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
```


Now `apply_discount(Decimal("0.10"), Decimal("10.00"))` returns `Decimal("0.09")` exactly. The `quantize` step rounds to two decimal places using the standard banker's rounding mode.


**Tradeoffs of the fix:**


- *Calling-site changes.* Callers must now pass `Decimal` values, not floats. If the values come from a database (which may store them as `NUMERIC` or `DECIMAL` in SQL), the conversion is natural. If they come from JSON (which has no Decimal type), the caller must explicitly convert from string. This is sometimes a feature (it forces explicit handling at the boundary) and sometimes a friction (callers used to floats must learn the new types).
- *Performance.* Decimal arithmetic is slower than float arithmetic (about 10-50x in CPython). For millions of price computations per second, the cost matters; for a typical web app doing dozens per request, it does not.
- *Library compatibility.* NumPy and Pandas treat Decimal as object dtype, which loses vectorization. If you need to do array-level monetary computation at scale, you may need to keep the values as floats and convert to Decimal only at boundaries, accepting the loss of exactness in intermediate computations.
- *Type hinting and code clarity.* The type hint `Decimal` instead of `float` is more honest about what the function expects and what it produces. This is small but real.


The book's stance: use Decimal for currency, use float for science and stats, and never store money as float in a database or computation that needs to round-trip exactly.


**AI sub-question.** *"This Python function multiplies a price by (1 - discount/100) and occasionally produces results like 0.09000000000000001 instead of 0.09. Convert it to use decimal.Decimal for exactness, with proper quantization to cents. Use ROUND_HALF_UP. Preserve the function's overall structure."* Verify: (1) `Decimal(str(price))` or accepting Decimal directly, not `Decimal(price)` from a float (which would carry the binary approximation into the Decimal); (2) `quantize(Decimal("0.01"))` with explicit rounding mode; (3) the function returns a Decimal, not a float.


**Q3.** You are reviewing this code, which a teammate submitted to a PR for a chatbot project:


```
def truncate_for_display(text, max_chars=50):
    if len(text) > max_chars:
        return text[:max_chars] + "..."
    return text
```


The function is supposed to truncate strings to display in a UI. But the QA team filed a bug: when the text contains emoji or non-Latin characters, the truncation sometimes "looks wrong" — they show garbled characters at the end. Diagnose the problem and propose a fix. Reference the Unicode concepts the chapter covered.


**Answer:** The bug has two related layers.


**Layer 1: Codepoints vs grapheme clusters.** `len(text)` counts Unicode *codepoints*, and `text[:max_chars]` slices by codepoints. But humans perceive *grapheme clusters*, which can be sequences of multiple codepoints rendered as one visual character. Examples:


- An emoji like 👨👩👧 (family emoji) is composed of multiple codepoints joined by Zero-Width Joiner (U+200D). Slicing in the middle of the sequence produces a visually broken emoji.
- An accented character like é can be one codepoint (U+00E9) or two (U+0065 'e' + U+0301 combining acute accent). The two-codepoint form, if you slice between them, leaves a dangling combining mark that may render attached to the next character or as a tofu box.
- Hindi devanagari conjuncts, Arabic ligatures, Korean Hangul jamo — all can have multi-codepoint cluster representations that slicing breaks.


**Layer 2: Surrogates.** A separate issue, less common in 2026: codepoints above U+FFFF (which includes most emoji) are stored as a single codepoint in Python 3's `str`, *but* if you encode and then decode through UTF-16 (some Windows APIs), they become surrogate pairs. Slicing a UTF-16 byte sequence between the high and low surrogate produces garbage. Python's `str` itself does not have this issue; you only hit it if you serialize through UTF-16.


**The fix.** For correct user-facing truncation, slice on *grapheme cluster* boundaries. Python's standard library does not include a grapheme-cluster iterator; the cleanest fix uses the `regex` package (PyPI, not the standard `re`) or `grapheme`:


```
import regex  # pip install regex

def truncate_for_display(text: str, max_clusters: int = 50, suffix: str = "...") -> str:
    """Truncate text to at most max_clusters grapheme clusters, with suffix on overflow."""
    clusters = regex.findall(r"\X", text)
    if len(clusters) &#x3C;= max_clusters:
        return text
    return "".join(clusters[:max_clusters]) + suffix
```


`regex.findall(r"\X", text)` returns the list of grapheme clusters. Slicing the list and rejoining preserves cluster boundaries.


Alternative: use `grapheme` (`pip install grapheme`):


```
import grapheme

def truncate_for_display(text: str, max_clusters: int = 50, suffix: str = "...") -> str:
    if grapheme.length(text) &#x3C;= max_clusters:
        return text
    return grapheme.slice(text, 0, max_clusters) + suffix
```


A weaker fix that avoids adding a dependency, and is acceptable if you only need to handle accented Latin and emoji: normalize to NFC first, which combines decomposed accents into precomposed forms:


```
import unicodedata

def truncate_for_display(text: str, max_chars: int = 50) -> str:
    normalized = unicodedata.normalize("NFC", text)
    if len(normalized) > max_chars:
        return normalized[:max_chars] + "..."
    return normalized
```


NFC handles most European accent cases but does not solve emoji ZWJ sequences. For a chatbot UI that displays user-generated content from anywhere in the world, the regex/grapheme fix is the correct one.


**AI sub-question.** *"My Python function truncates strings by codepoint and occasionally breaks emoji or accented characters in the output. Rewrite it to truncate by grapheme cluster instead. Use the regex package (pip install regex). Preserve the function signature and the '...' suffix behavior."* Verify: (1) the rewrite imports `regex`, not `re` (the stdlib `re` does not support `\X`); (2) the suffix is appended only when truncation happened; (3) the function still returns the original string unchanged if shorter than the limit.


**Q4.** Write a 30-line Python script that reads a UTF-8 text file, finds the most common word (case-insensitively, ignoring punctuation), and prints it. Use f-strings for output. Handle the case of an empty file gracefully. Use the standard library only (no `regex`, no third-party packages).


**Answer:**


```
import sys
from collections import Counter
from pathlib import Path
from string import punctuation


def most_common_word(path: Path) -> tuple[str, int] | None:
    """Return the (word, count) pair for the most common word in the file, or None if empty."""
    with path.open("r", encoding="utf-8") as f:
        text = f.read()
    if not text.strip():
        return None
    # Strip punctuation and lowercase (using casefold for Unicode correctness)
    cleaned = text.translate(str.maketrans("", "", punctuation))
    words = cleaned.casefold().split()
    if not words:
        return None
    counter = Counter(words)
    word, count = counter.most_common(1)[0]
    return word, count


def main():
    if len(sys.argv) != 2:
        print("usage: most_common.py &#x3C;path>", file=sys.stderr)
        sys.exit(2)
    result = most_common_word(Path(sys.argv[1]))
    if result is None:
        print("(file is empty or contains no words)")
        return
    word, count = result
    print(f"Most common word: {word!r} (appeared {count} time{'s' if count != 1 else ''})")


if __name__ == "__main__":
    main()
```


Notes:


- `path.open("r", encoding="utf-8")` opens in text mode with explicit UTF-8 (portable across macOS, Linux, Windows).
- `str.maketrans("", "", punctuation)` builds a translation table that deletes every ASCII punctuation character. For non-ASCII punctuation (Chinese quotes, French guillemets), this is incomplete; a more thorough version would use `unicodedata.category` to filter all punctuation categories. The standard-library-only constraint accepts the limitation.
- `casefold()` rather than `lower()` for case-insensitive matching.
- `Counter.most_common(1)` returns a list of (word, count) tuples; we take the first.
- f-string uses `!r` to wrap the word in single quotes for clarity, and a small ternary handles the singular/plural of "time".


**AI sub-question.** *"Write a Python script that reads a UTF-8 file and prints the most common word, case-insensitively, ignoring ASCII punctuation. Use only the standard library. Handle empty files. Use f-strings for output. The script should accept the filename as a command-line argument."* Verify: (1) explicit `encoding="utf-8"` on open; (2) casefold not lower; (3) graceful handling of empty input; (4) f-string for output, not `%` or `.format`; (5) `if __name__ == "__main__":` guard.


### Think Deeper


**Q1.** Python's choice to make `bool` a subclass of `int` is unusual among modern languages (Go, Rust, Swift, TypeScript all treat boolean as a distinct type). Argue (a) that Python made the right call given its history and goals, and (b) that the choice was a mistake. Then state which you would recommend if Python were being designed fresh in 2026.


**Answer:**


**(a) Right call.** Python's bool descended from a pattern in earlier versions where there was no `bool` type at all; you used 0 and 1 for false and true. When `bool` was added (in Python 2.3, around 2003), making it a subclass of int was the natural way to preserve all the existing code that depended on the integer behavior. Removing the subclass relationship would have broken every program that did `count = sum(predicate(x) for x in items)`, every program that did `flag * value`, every program that used `True` as `1` somewhere by accident or design.


The subclass relationship also has a genuine intellectual neatness: in mathematics, the truth values false and true *are* the elements of the field of two elements, and arithmetic on them is well-defined. Python's bool-is-int respects this. Counting truthy values with `sum(...)` is a clean idiom that benefits from the design. The cognitive cost is low for working programmers (almost no code is harmed by it) and the practical benefit (idiomatic counting, backward compatibility) is real.


**(b) Mistake.** A language with a distinct `bool` type catches bugs that Python's design misses. The classic example: a function returns `bool` to indicate success/failure, and downstream code does `result + 1` (typo for `result and 1`); Python silently produces 1 or 2 instead of catching the type error. Go and Rust would refuse to compile the expression because bool and int are not arithmetically compatible. The Python pattern of "use bool as int when convenient" makes some bugs invisible.


Beyond bugs, the design is conceptually muddy. A bool is not "an integer that happens to take two values." It is a different *kind* of thing: a truth value, with logical operations (`and`, `or`, `not`), not arithmetic operations (`+`, `*`). Conflating them is a category error in the type system. JSON and most external data formats have a separate boolean type for a reason.


**(c) Fresh design in 2026.** I would lean toward a *distinct* bool type, with explicit conversion (`int(my_bool)` to get 0/1, `bool(my_int)` to coerce non-zero to True) and explicit syntax for counting (`sum(1 for x in items if predicate(x))` rather than `sum(predicate(x) for x in items)`). The clarity gain is worth the small loss of ergonomics. Most modern languages have made this choice, and the resulting code is easier to reason about.


Python cannot retroactively change the design; the cost would be vast. But if you are designing a new dynamic language today, take the distinct-type path. The Pythonic instinct of "respect existing patterns and serve practical use" is right for Python *as it exists*, not necessarily right *as a general principle*.


**Q2.** The bytes/str split in Python 3 was famously painful in 2010-2015 because everyone's Python 2 code had been written assuming `str` could be either text or bytes interchangeably. Argue that the split was worth the pain, and identify one specific kind of bug it prevented at scale.


**Answer:** The split was worth the pain, and the specific kind of bug it prevented is the *mojibake-at-the-boundary* bug.


In Python 2, the implicit conversion between `str` (bytes) and `unicode` (text) used the default encoding, which on most systems was ASCII. If you concatenated `"hello"` (str) and `u"wörld"` (unicode), Python 2 would silently convert the str to unicode via ASCII decoding, succeed for ASCII text, and fail with `UnicodeDecodeError` for any byte sequence outside ASCII. Worse, if you set the default encoding to UTF-8 (a common workaround), the implicit conversion would silently succeed for *all* byte sequences that happened to be valid UTF-8, producing mojibake when the bytes were actually some other encoding.


The result, at scale, was that Python 2 codebases routinely contained latent encoding bugs that surfaced when users with non-ASCII names, addresses, or content interacted with the system. Bugs would manifest as garbled output, lost data, or production crashes, hours or days after the bad input was received, far from the line that introduced the issue. Debugging these was miserable: the error message rarely pointed at the actual conversion site.


Python 3 made the type split strict: you cannot concatenate `bytes` and `str`. The boundary is at the point of encode/decode, where you must specify the encoding explicitly. Bugs are now caught at the boundary, with clear error messages naming the types involved. The mojibake-at-distance class of bug is essentially extinct in well-written Python 3 code.


The pain of the migration was real (years of porting, library compatibility issues, support tickets). The payoff is permanent: a category of bugs that used to be common in Python 2 simply does not occur in Python 3. This is one of the language's better trades.


**Q3.** Pick a specific f-string feature you find most useful in 2026 (self-documenting `{x=}`, format-spec inline expressions, conversion flags, relaxed quoting, or another) and write a 200-word essay on why it changed how you write Python code. Frame it as "the moment I realized why this matters." Do not begin with "First..." or "Let me explain."


**Answer:**


The moment was a debugging session at 1:30 a.m., a few days after the 3.8 release, on a production data-pipeline bug that was producing wrong totals for one customer's account. I had been adding `print(f"x: {x}, y: {y}, z: {z}")` lines for an hour, manually keeping the variable names in sync with their values, manually checking after each rename. I changed `z` to `z_after_conversion` and forgot to update the print's label. The next iteration showed `z: 4.99` in the log, except `z` no longer existed; what was being printed was `z_after_conversion`. I lost twenty minutes confidently believing a variable that had been renamed.


The next morning I learned about `f"{x=}"`. The syntax expands to `"x=" + repr(x)` in the output, and crucially the *label* is the literal variable name from the source code. Rename the variable and the label stays in sync, because they are the same string. No more drift between the print label and the printed value.


That single feature changed how I write debug code. Instead of `print(f"value: {value}")` I now write `print(f"{value=}")`, in five fewer characters, with strictly better information. The output is also more parseable: `value=42` is easier to grep for than `value: 42`. The feature looks like a tiny convenience until you use it in earnest, and then it looks like every other language's debug-print is missing something. Python had a *humane* feature added in 3.8, and it ranks in my private top-ten of small language changes that paid for themselves a thousand-fold.


**Q4.** *Teach a beginner.* A new hire on your team — fluent Java, never wrote Python 3 — sends you this Slack message: "I keep getting `TypeError: a bytes-like object is required, not 'str'` on what feels like random lines. Why does Python 3 do this? Just convert it for me already." Write a 250-word reply that (a) acknowledges the frustration, (b) gives a mental model rather than a rule, (c) ends with one specific habit they can adopt today that eliminates 90% of these errors. Don't begin with "First" or "Welcome." Don't use the word "encoding" until your third paragraph.


**Answer (model exemplar):**


The frustration is fair. Java conflates these; Python 3 separates them deliberately; once the separation clicks, the errors stop.


There are two kinds of "text" in a computer's memory: the abstract sequence of characters a human reads (Python's `str`) and the concrete sequence of 8-bit bytes that travels over networks and sits on disk (Python's `bytes`). They look similar — both are sequence-shaped, both have lengths, both slice — but they are *not* interchangeable, because the same string can be many different byte sequences depending on how it was serialized, and the same byte sequence can decode to different strings depending on which convention you choose. Java's `String` hides the distinction at the cost of getting it wrong for non-Western text; Python 3 refuses to hide it.


The errors are Python catching the moment you crossed the boundary in the wrong direction. `.encode()` is the bridge `str` → `bytes` (you're committing to a specific serialization encoding). `.decode()` is the bridge `bytes` → `str` (you're committing to a specific deserialization). The interpreter wants you explicit about which direction.


The habit that eliminates 90% of these errors: **always pass `encoding="utf-8"` when you open a file or call `.encode()` / `.decode()`, and always know whether your variable is `str` or `bytes` at every line.** `requests` and `httpx` give you `response.text` (str, decoded) and `response.content` (bytes, raw); pick one consciously per call. File reads return `str` if you open `"r"` and `bytes` if you open `"rb"`. Every error you described vanishes when the boundary is conscious. After a week of this discipline, the `TypeError`s stop appearing — not because they got rarer, but because you stopped writing the code that produced them.


---


## Chapter Summary


We toured Python's built-in numeric and string types and discovered that the parts of the language that look most boring are also the parts that hide the most sharp edges. Integers are arbitrary precision and never overflow. Floats are IEEE-754 doubles and have all the rounding quirks that implies; `math.isclose` is the test, not `==`. Booleans are integers, with all the small idioms and small risks that follow.


Strings are sequences of Unicode codepoints. Bytes are sequences of 8-bit values. The two are strictly separate in Python 3, and explicit encoding/decoding at the boundary is the discipline. Default to UTF-8 for everything; specify the encoding when you open a file.


f-strings are the 2026 default for string formatting. They are concise, fast, and (since 3.8) self-documenting via `{x=}`. Format specs after `:` give you the full control of the older `.format` method without its verbosity.


We met our AI Collaboration sidebar in the prompt-comparison format: vague prompts produce fragile code; specific prompts that name the edge cases produce careful code. The skill of prompting an LLM is the skill of specifying. Chapter 27 builds the full workflow.


Chapter 5 turns to collections: list, tuple, dict, set, and the modern containers in `collections` and friends. The four workhorses of Python data structures, plus the modern dataclass and TypedDict containers that increasingly stand alongside them.

© Socratopia — socratopia.app← PreviousPythonic Philosophy, the Zen, EAFP, and Where Python Contradicts ItselfNext →Chapter 5.5: Dictionaries — Python's Secret Weapon•*Pin encoding utf-8 on every open, know str-versus-bytes at every line, and after a week the TypeErrors do not get rarer — you just stop writing the code that produces them. Chapter 5 takes us to the four collection workhorses next.

Download FreeSocratopia · No reading required · No language barrier