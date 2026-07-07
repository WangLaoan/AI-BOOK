# Chapter 4: Integer Types Honestly — Width, Signedness, Promotion, C23 `_BitInt`, `&#x3C;stdckdint.h>`


Sigrid's team at Beacon Avionics writes integer code under MISRA C, on a 32-bit ARM Cortex-M4 microcontroller. Every integer variable in her code is reviewed by name and by type. She does not use plain `int`. She does not use plain `long`. She uses `uint16_t`, `int32_t`, `uint64_t`, and for the new code she writes in 2026, `_BitInt(40)` when she needs exactly 40 bits for a hardware register layout. Her reviewers ask, on every code review: *why this type? Why not one bit narrower? Why not one bit wider? What happens at the boundary?*


This chapter teaches integer types as Sigrid teaches them. The C standard's integer model is more complex than most working programmers realize, and the complexity is the source of two of the Six C Lies. Lie #3 (signed overflow assumed to wrap) and Lie #4 (implicit integer narrowing) are this chapter's daily occupants.


We will not enumerate every detail of every conversion rule. We will focus on the rules that bite, the rules that the LLM gets wrong, and the C23 features (`_BitInt(N)`, `&#x3C;stdckdint.h>`, `&#x3C;stdbit.h>`) that give modern code better tools.


## 4.1 The Five Width Families and the Three Signedness Variants


C's integer types form a two-axis grid: width × signedness.


**Width families** (in order of minimum width guaranteed by the standard):


| Family | Standard minimum width | Typical width on 64-bit Linux |
|---|---|---|
| `char` | 8 bits | 8 bits |
| `short` | 16 bits | 16 bits |
| `int` | 16 bits | 32 bits |
| `long` | 32 bits | 64 bits |
| `long long` | 64 bits | 64 bits |


**Signedness variants**: each family has signed and unsigned forms. `signed char` vs `unsigned char`. `signed short` (usually just `short`) vs `unsigned short`. And so on. Plain `char` is a special case: it is either signed or unsigned, platform-dependent.


The grid produces ten distinct integer types (plus `_Bool` and the C23 additions). In addition, C99 introduced **fixed-width types** in `&#x3C;stdint.h>`:


| Type | Width |
|---|---|
| `int8_t` / `uint8_t` | exactly 8 bits |
| `int16_t` / `uint16_t` | exactly 16 bits |
| `int32_t` / `uint32_t` | exactly 32 bits |
| `int64_t` / `uint64_t` | exactly 64 bits |
| `intptr_t` / `uintptr_t` | wide enough to hold a pointer |
| `intmax_t` / `uintmax_t` | the widest integer type |
| `size_t` (from `&#x3C;stddef.h>`) | unsigned, wide enough for any object size |
| `ptrdiff_t` (from `&#x3C;stddef.h>`) | signed, result of pointer subtraction |


The rule for 2026: **prefer fixed-width types when you care about width**. Use `int32_t` instead of `int` when you need 32 bits exactly. Use `size_t` for sizes and array indices. Use `uintptr_t` for pointer-shaped integers. Use plain `int` only when the value is small (a flag, a return code, a small counter) and you do not want to make a portability claim about width.


This rule is enough to avoid most cross-platform surprises. The deeper rules (integer promotion and the usual arithmetic conversions) kick in regardless of which type you chose, so understanding them is necessary even with fixed-width discipline.


## 4.2 Integer Promotion and the Usual Arithmetic Conversions


C performs implicit conversions on integer operands of arithmetic operators. The rules are precise and surprising.


### Integer promotion


Before most binary operators evaluate, each operand smaller than `int` is promoted to `int` (if `int` can represent all values of the original type) or `unsigned int` (otherwise). This is called *integer promotion*.


```
uint8_t a = 200, b = 100;
uint8_t c = a + b;       // a and b are promoted to int; the addition is in int
                          // result is 300, fits in int (no overflow there)
                          // assignment to uint8_t truncates 300 to 44
```


The rule that catches people: `uint8_t + uint8_t` is performed *in `int`*, not in `uint8_t`. The intermediate result is a wide `int`. The final assignment narrows it.


The rule that catches LLMs: this promotion can produce *signed* intermediate values from *unsigned* small types, which interacts badly with signed-overflow rules later in the expression.


```
uint16_t u = 50000;
int      i = u * u;       // u is promoted to int (signed!)
                           // 50000 * 50000 == 2,500,000,000
                           // INT_MAX on 32-bit int is 2,147,483,647
                           // Signed overflow: UNDEFINED BEHAVIOR
```


This is the second-most-cited surprise in C integer code, after Lie #3 itself. A multiplication that looks like "two unsigned 16-bit values produce a 32-bit result" is in fact "two values promoted to signed 32-bit, multiplied with possible signed overflow." UBSan catches this at runtime; defensive code casts one operand to a wider unsigned type before multiplying:


```
uint16_t u = 50000;
uint32_t result = (uint32_t)u * u;    // explicit widening, unsigned multiplication
```


Or, using `&#x3C;stdckdint.h>`:


```
uint32_t result;
if (ckd_mul(&#x26;result, u, u)) {
    /* overflow */
}
```


### The usual arithmetic conversions


If the two operands of a binary operator have different types *after* integer promotion, the *usual arithmetic conversions* bring them to a common type. The rules (slightly simplified):


1. If either operand is `long double`, the other is converted to `long double`.
2. Otherwise, if either is `double`, the other is converted to `double`.
3. Otherwise, if either is `float`, the other is converted to `float`.
4. Otherwise (both are integer), if both operands have the same signedness, the narrower is converted to the wider.
5. Otherwise, if the unsigned operand's type is at least as wide as the signed operand's type, the signed operand is converted to unsigned.
6. Otherwise, if the signed operand's type can represent all values of the unsigned operand's type, the unsigned operand is converted to the signed type.
7. Otherwise, both are converted to the unsigned version of the signed type.


Rule 5 is the catastrophic one:


```
int      i = -1;
unsigned u = 1;
if (i &#x3C; u) {
    printf("negative is less than positive\n");
} else {
    printf("oh no\n");
}
```


This prints "oh no" on every modern system. Why? Rule 5: `i` is converted to `unsigned`. `-1` becomes `UINT_MAX` (a very large unsigned number). `UINT_MAX > 1`. The comparison is false.


This is the "integer comparison with mixed signedness" trap. It is everywhere in real code. Static analyzers and `-Wsign-compare` catch many cases. The defense is to **never mix signed and unsigned in arithmetic or comparisons**, choose one signedness, stick to it, cast at the boundary if you must convert.


### Common Misconception: "Casts in C are free"


Many programmers think of casts as zero-cost annotations. They are not. A cast that narrows (`(int8_t)some_int32`) can lose information. A cast that crosses signedness can change the value's interpretation. A cast from a pointer to an integer or vice versa can be implementation-defined or undefined depending on the alignment of the result.


Treat every cast as a *contract* you are signing: "I promise this conversion is safe and intended." Reviewers should ask, on every cast, *why is this cast here? What does it convert? Could it lose information?*


## 4.3 Lie #4 — Implicit Narrowing at Boundaries


The Python/C boundary is a famous source of Lie #4. Consider this CPython C extension snippet, written by an LLM:


```
static PyObject *
my_extension_function(PyObject *self, PyObject *args) {
    const char *buf;
    int length;
    if (!PyArg_ParseTuple(args, "s#", &#x26;buf, &#x26;length)) {
        return NULL;
    }
    /* process buf with length characters */
    return PyBytes_FromStringAndSize(buf, length);
}
```


With `#define PY_SSIZE_T_CLEAN` defined before `Python.h` (the modern CPython convention, mandatory since 3.13), the `s#` format code in `PyArg_ParseTuple` writes a `Py_ssize_t` value into the length pointer. `Py_ssize_t` is signed and pointer-width: 64 bits on a 64-bit system. But the LLM declared `int length`, which is 32 bits. The format code does not narrow safely; the address `&#x26;length` points at a 4-byte slot, but the API writes 8 bytes through it.


In practice on x86-64: the format code writes 8 bytes through the pointer `&#x26;length`, but `&#x26;length` only addresses 4 bytes. The other 4 bytes overwrite whatever is adjacent in the stack, possibly a saved frame pointer, possibly nothing, possibly the canary for stack-smashing protection. This is *memory corruption*, not just integer narrowing. The LLM made the error by reaching for `int` as the "default integer type" without considering the boundary contract.


The fix:


```
static PyObject *
my_extension_function(PyObject *self, PyObject *args) {
    const char *buf;
    Py_ssize_t length;        /* correct type for s# */
    if (!PyArg_ParseTuple(args, "s#", &#x26;buf, &#x26;length)) {
        return NULL;
    }
    return PyBytes_FromStringAndSize(buf, length);
}
```


This is Tomás's chapter (Ch 15) topic in detail. The Lie #4 takeaway for now: *at every FFI boundary, every type-format conversion, every system-call interface, look up the documented type and match it exactly*. Do not assume `int` is "close enough." `int` is 32 bits; `size_t` is 64 bits; `Py_ssize_t` is 64 bits; `off_t` is 64 bits (on most modern systems with large-file support). They are different.


### The defensive pattern


When you must convert between types of different widths, use checked conversions:


```
#include &#x3C;limits.h>
#include &#x3C;stdbool.h>

bool size_to_int(size_t in, int *out) {
    if (in > (size_t)INT_MAX) return false;
    *out = (int)in;
    return true;
}
```


Or, with C23, use the bit-precise `_BitInt` types as an intermediate where the exact width is part of the design:


```
typedef _BitInt(40) bit40_t;    /* exactly 40-bit signed */
```


`_BitInt(N)` is C23's answer to "I need exactly N bits, no implicit promotion games." We will see it in §4.5.


## 4.4 Lie #3 — Signed Overflow Revisited


We met Lie #3 in Chapter 3. Here we see the integer-types angle.


### What overflow can do


Signed overflow is UB in all signed integer types (`signed char`, `short`, `int`, `long`, `long long`). The compiler exploits this by assuming arithmetic operations stay within the value range of the type. Loops with signed index variables are a frequent victim:


```
int sum_array(const int *arr, int n) {
    int total = 0;
    for (int i = 0; i &#x3C; n; i++) {
        total += arr[i];
    }
    return total;
}
```


Two UB-relevant things:


1. `i &#x3C; n` and `i++`: if `n` is `INT_MAX`, then the increment `i++` after `i == INT_MAX` is UB. The compiler may assume this never happens, which is usually fine (you would not have `INT_MAX` array elements), but the assumption is part of the optimizer's reasoning.
2. `total += arr[i]`: if the sum overflows `int`, UB.


The 2026 fixes:


- For the loop, prefer `size_t` (unsigned, no signed-overflow concern):

```
int sum_array(const int *arr, size_t n) {
    int total = 0;
    for (size_t i = 0; i &#x3C; n; i++) {
        /* ... */
    }
}
```
- For the accumulation, use a wider accumulator:

```
int64_t total = 0;
total += arr[i];   /* int promotes to int64_t, no overflow until 2^63 elements */
```
- Or use `&#x3C;stdckdint.h>`:

```
int total = 0;
for (size_t i = 0; i &#x3C; n; i++) {
    if (ckd_add(&#x26;total, total, arr[i])) {
        /* overflow */
        return INT_MAX;
    }
}
```


Each fix is appropriate for a different situation. Pick the one that matches your function's contract.


### Unsigned overflow is defined; signed overflow is UB


A crucial distinction the LLM regularly muddles. `unsigned` arithmetic wraps modulo `2^N` by definition; it is *not* UB. Signed arithmetic that overflows *is* UB.


```
unsigned int u = UINT_MAX;
u = u + 1;                  /* defined: u becomes 0 */

int s = INT_MAX;
s = s + 1;                  /* UNDEFINED BEHAVIOR */
```


This means that if you genuinely want wraparound behavior, for hash functions, cryptographic constants, deliberate modular arithmetic, use unsigned types. The compiler will honor the wraparound, optimize accordingly, and the sanitizer will not complain.


### Defensive idioms for signed code that must not overflow


1. Switch to unsigned where wraparound is the desired semantics.
2. Use `&#x3C;stdckdint.h>` where you need to detect overflow.
3. Use a wider type as accumulator (`int64_t` for accumulating `int`s).
4. Check operands *before* the operation:

```
if (b > 0 &#x26;&#x26; a > INT_MAX - b) overflow();
else if (b &#x3C; 0 &#x26;&#x26; a &#x3C; INT_MIN - b) underflow();
else sum = a + b;
```


Pattern 4 is what code from before C23 used. In 2026, prefer pattern 2 (`&#x3C;stdckdint.h>`) when available.


## 4.5 C23's New Integer Tools


C23 added several integer features that change how modern C is written. Some are widely available in 2026; some are not.


### `_BitInt(N)`


Bit-precise integer types: `_BitInt(N)` for signed N-bit, `unsigned _BitInt(N)` for unsigned. N can be any positive integer up to the implementation's maximum (clang allows up to roughly 8 million bits; GCC's support is more limited).


```
_BitInt(40) hardware_register;     /* exactly 40 bits, signed */
unsigned _BitInt(7) port_id;        /* exactly 7 bits, unsigned */
unsigned _BitInt(128) big_unsigned; /* 128 bits, larger than uint64_t */
```


Crucially, `_BitInt` types do *not* participate in integer promotion. `unsigned _BitInt(7) a, b; a + b` stays in `unsigned _BitInt(7)`, with overflow that wraps modulo `2^7` (for unsigned). This is the fix to the "small unsigned promoted to signed int" trap from §4.2.


Use cases:


- **Hardware registers** with non-power-of-2 widths. The Cortex-M4 has 7-bit interrupt priority registers; modeling them as `unsigned _BitInt(7)` makes the intent explicit.
- **Capacity arithmetic** that must not overflow at intermediate computations. `unsigned _BitInt(64)` for size math, with `&#x3C;stdckdint.h>` for the operations.
- **Big-integer arithmetic** without dropping to a library. `_BitInt(128)`, `_BitInt(256)` for cryptographic primitives.


Caveat: C23 `_BitInt` support is uneven across compilers in 2026. Clang 17+ has good support; GCC 13's support is partial; MSVC is still catching up. Datestamp your code with a note about which compiler versions you tested.


### `&#x3C;stdckdint.h>` — Checked Integer Arithmetic


`&#x3C;stdckdint.h>` provides `ckd_add`, `ckd_sub`, `ckd_mul`:


```
#include &#x3C;stdckdint.h>

int a, b, result;
if (ckd_add(&#x26;result, a, b)) {
    /* overflow detected */
}
```


Each function:


- Performs the operation as if in infinite-precision integer arithmetic.
- Writes the truncated result to `*result`.
- Returns `true` if the infinite-precision result does not fit in the type of `*result`.


The operations are well-defined for all signed and unsigned integer types, and for `_BitInt`. No UB occurs even on overflow. This is the modern replacement for hand-rolled overflow checks.


Availability: clang 17+, GCC 14+, MSVC partial. Pre-C23 substitute is `__builtin_add_overflow` and friends (GCC/clang).


### `&#x3C;stdbit.h>` — Bit-Manipulation Standard Functions


C23 added `&#x3C;stdbit.h>` with standardized bit-manipulation:


```
#include &#x3C;stdbit.h>

unsigned int x = 0b00010100;
int count = stdc_count_ones(x);     /* popcount: 2 */
int leading = stdc_leading_zeros(x); /* count leading zero bits */
int trailing = stdc_trailing_zeros(x); /* count trailing zero bits */
bool is_p2 = stdc_has_single_bit(x); /* power-of-2 check: false */
unsigned int p2 = stdc_bit_ceil(x); /* next power of 2: 32 */
```


Before C23, these required compiler intrinsics (`__builtin_popcount`, `__builtin_clz`) or hand-rolled implementations. The standard functions compile to the same single instructions on modern x86-64 (`popcnt`, `lzcnt`, `tzcnt`).


Sigrid uses `stdc_has_single_bit` to validate that a hash table capacity is a power of 2 at config time. The named function is more readable than `(x &#x26; (x - 1)) == 0`.


### Other C23 integer features


- `nullptr` as a typed NULL pointer constant (replaces the `(void *)0` definition that has subtle gotchas).
- `[[nodiscard]]` attribute on functions returning error codes — caller must check the return.
- `constexpr` for object definitions (not functions, unlike C++).


## 4.6 The Era 3 Hash Table


Recall Thread B (from Chapter 1's overview): one hash table written in four C eras. Here is the Era 3 (safety-first C23) capacity-math code, which Sigrid wrote for Beacon Avionics:


```
#include &#x3C;stdckdint.h>
#include &#x3C;stdbit.h>
#include &#x3C;stdint.h>

struct HashTable {
    unsigned _BitInt(64) capacity;   /* exactly 64 bits, no promotion */
    unsigned _BitInt(64) count;
    Entry *entries;
};

[[nodiscard]]
bool ht_grow(struct HashTable *ht) {
    if (!stdc_has_single_bit(ht->capacity)) {
        return false;  /* invariant: capacity is a power of 2 */
    }
    unsigned _BitInt(64) new_capacity;
    if (ckd_mul(&#x26;new_capacity, ht->capacity, (unsigned _BitInt(64))2)) {
        return false;  /* capacity overflow */
    }
    Entry *new_entries = calloc(new_capacity, sizeof *new_entries);
    if (new_entries == NULL) {
        return false;
    }
    rehash(ht, new_entries, new_capacity);
    free(ht->entries);
    ht->entries = new_entries;
    ht->capacity = new_capacity;
    return true;
}
```


Notice the discipline:


- Capacity is a `_BitInt(64)`, not `size_t`, because Sigrid wants the type system to encode "this is a 64-bit unsigned, no implicit promotion." The `_BitInt(64)` does not participate in integer promotion.
- `ckd_mul` detects overflow without invoking UB.
- `stdc_has_single_bit` checks the invariant that capacity is a power of 2.
- The function is marked `[[nodiscard]]` — callers must check the return value or get a compiler warning.


This is the Era 3 voice: every operation that can fail has a check, every conversion has explicit width, every contract is encoded in the type.


## 4.7 What Sigrid Cannot Do — Sidebar


MISRA C 2012 forbids several patterns that are common in non-safety-critical C:


- **No dynamic memory allocation after init.** Sigrid does not call `malloc` in the steady-state code path. The hash table, if used at all, is pre-allocated.
- **No recursion.** Functions cannot call themselves directly or transitively.
- **No `goto` (with narrow exceptions).** Control flow is structured.
- **No implicit conversions in arithmetic expressions** (Rule 10.x family). Every conversion that changes signedness or width is explicit.
- **No use of bit-fields in unions** (some Rules). Hardware-register modeling uses bit-precise types like `_BitInt`.


The result is C that looks like C with extra discipline. Sigrid's `ht_grow` above would not literally appear in her codebase because it uses `malloc`; instead, she has pre-allocated entries and grows by reassigning slots, with capacity fixed at init.


The MISRA constraints are not unique to Beacon Avionics — automotive ISO 26262, medical IEC 62304, industrial IEC 61508 all impose similar rules. Sigrid's vocabulary is widely shared across safety-critical embedded.


## 4.X Exercises


### Concept Check


**Q1.** What is `sizeof(int)` guaranteed to be by the C standard? What is it actually on a 64-bit Linux system?


**Answer:** The standard guarantees `sizeof(int) >= sizeof(short) >= 2 bytes`. It does *not* guarantee 4 bytes. On 64-bit Linux (and macOS and Windows), `sizeof(int) == 4` because all major platforms use the ILP32 or LP64 model where `int` is 32 bits. But code that depends on `sizeof(int) == 4` is technically not portable to all standards-compliant implementations. The fix: use `int32_t` when you need exactly 32 bits.


**Q2.** What is integer promotion, and what triggers it?


**Answer:** Integer promotion converts any integer type smaller than `int` (such as `char`, `short`, `_Bool`, bit-fields) to either `int` (if `int` can hold all values of the original type) or `unsigned int` (otherwise). It is triggered when a small-integer operand appears in an expression where integer arithmetic is performed: as an operand to a binary operator, in a function argument to a variadic function, in a `printf` format match, and so on. The crucial consequence is that arithmetic on small unsigned types (`uint8_t`, `uint16_t`) is actually performed in `int` (which is signed), potentially producing signed overflow in the intermediate computation.


**Q3.** Why is this code undefined behavior?


```
int s = INT_MAX;
s = s + 1;
```


**Answer:** Signed integer overflow is undefined behavior in C. The standard does not require the result to wrap, trap, saturate, or produce any specific value. The compiler is allowed to assume `s + 1` does not overflow when optimizing, and to delete or rewrite code that would only matter in the overflow case. To get wrap-around behavior, use an unsigned type. To detect overflow, use `&#x3C;stdckdint.h>`'s `ckd_add`.


**Q4.** In the expression `(int)(-1) &#x3C; (unsigned)1`, which result does C produce, and why?


**Answer:** The comparison evaluates to *false*. By the usual arithmetic conversions (specifically, the rule that when one operand is signed and the other is unsigned of equal or greater rank, the signed operand is converted to unsigned), the `-1` is converted to `unsigned`, becoming `UINT_MAX` (a very large number). The comparison is then `UINT_MAX &#x3C; 1`, which is false. To get the "intuitive" comparison, cast the unsigned to a wider signed type first, or use explicit signed comparison: `(int)(-1) &#x3C; (int)(unsigned)1` evaluates correctly to true because the `(int)` cast brings the unsigned `1` back to signed `1`.


### Application Problems


**Q1.** Tomás writes a CPython C extension and asks an LLM for a "fast checksum function for a byte buffer." The LLM produces:


```
int checksum(const unsigned char *buf, int n) {
    int sum = 0;
    for (int i = 0; i &#x3C; n; i++) {
        sum = sum * 31 + buf[i];
    }
    return sum;
}
```


Tomás calls this from Python with `bytes(b'a' * 200_000_000)` (a 200-megabyte buffer). Identify two integer-related problems and propose fixes.


Hint
Look at the parameter type `int n`, and at the accumulation `sum = sum * 31 + buf[i]`.


**Answer:** Two integer-related problems.


*First*: the parameter `int n` is too narrow. Python's `len()` returns a `Py_ssize_t`, which is 64 bits on 64-bit systems. Passing a 200,000,000-element buffer is within `INT_MAX` (about 2.1 billion), so this particular call works, but a 3-billion-byte buffer (within `Py_ssize_t` range on a 64-bit system) would silently narrow to a negative `int` and cause unpredictable behavior (Lie #4). The fix: `Py_ssize_t n` (or `size_t n` for a more portable signature).


*Second*: the accumulation `sum = sum * 31 + buf[i]` is signed `int` arithmetic. For most buffers it eventually overflows: signed overflow is UB (Lie #3). Even if the programmer intends checksum wrap-around behavior, signed overflow does not provide it portably. The fix: change `sum` to `uint32_t` so wrap-around is well-defined. The checksum's mathematical meaning does not change (it is still polynomial hashing modulo $2^{32}$
The 2026-style fix:


```
#include &#x3C;stdint.h>
#include &#x3C;stddef.h>

uint32_t checksum(const unsigned char *buf, size_t n) {
    uint32_t sum = 0;
    for (size_t i = 0; i &#x3C; n; i++) {
        sum = sum * 31u + buf[i];
    }
    return sum;
}
```


The `31u` suffix forces the multiplication in `unsigned int` arithmetic (avoiding any signed intermediate). The accumulation in `uint32_t` wraps modulo $2^{32}$
**Q2.** Sigrid is reviewing a junior teammate's code. The junior wrote:


```
uint8_t a = 200;
uint8_t b = 100;
if (a + b > 250) {
    /* handle overflow */
}
```


The junior expected the addition to be performed in `uint8_t` (i.e., to wrap to 44), and the comparison to be `44 > 250` (false), so the branch would not execute. In practice the branch *does* execute. Why? What does Sigrid recommend?


**Answer:** Integer promotion. `a` and `b` are `uint8_t`, both narrower than `int`. Before the addition, both are promoted to `int` (since `int` can represent all values of `uint8_t`, which is 0-255). The addition `200 + 100 == 300` is then performed in `int`, with no overflow (300 fits in `int`). The comparison `300 > 250` is true, so the branch executes.


The junior's mental model was "arithmetic in the type of the operands." The C reality is "arithmetic after integer promotion, in `int` or wider." This is a constant source of confusion.


Sigrid's recommendation in a MISRA-style codebase:


1. **Use explicit widths in arithmetic.** If the intent is `uint8_t` arithmetic, cast back explicitly:

```
uint8_t sum = (uint8_t)(a + b);   /* explicit narrowing back to uint8_t, sum is 44 */
if (sum > 250u) { ... }
```
2. **Or use C23 `_BitInt`** to make the type-of-arithmetic explicit:

```
unsigned _BitInt(8) a = 200, b = 100;
if (a + b > 250) { ... }   /* arithmetic in unsigned _BitInt(8); wraps to 44; branch not taken */
```
3. **Document the intent** in a comment: are we doing arithmetic that should wrap (cryptographic, checksum), or arithmetic that should not wrap (logical math)? If wrap is intended, use unsigned types; if not, use a wider type and check for overflow.


The junior's fix should align with the function's intent. If they wanted "detect overflow," `(int)(a) + (int)(b) > UINT8_MAX` is the correct comparison. If they wanted "arithmetic that wraps," the explicit narrowing pattern is correct.


**Q3.** The following loop is in a 2008 vintage Postgres patch. Marek is updating it for clang 17 with `-fsanitize=undefined`:


```
int compute_average(const int *values, int n) {
    int total = 0;
    for (int i = 0; i &#x3C; n; i++) {
        total += values[i];
    }
    return total / n;
}
```


UBSan flags the function on a particular dataset. Identify what the sanitizer is likely catching, propose a fix, and explain the trade-off the fix makes.


**Answer:** UBSan is likely catching one of two things:


1. *Signed integer overflow in the accumulation `total += values[i]`*. If the sum of `values` exceeds `INT_MAX`, the addition overflows, which is UB.
2. *Division by zero `total / n`*, if a caller passes `n == 0`. This is also UB (integer division by zero).


The fix to (1): widen the accumulator.


```
int compute_average(const int *values, int n) {
    int64_t total = 0;
    for (int i = 0; i &#x3C; n; i++) {
        total += values[i];      /* values[i] is int; widens to int64_t for addition */
    }
    if (n == 0) return 0;        /* or signal error */
    return (int)(total / n);     /* the average fits in int if all values do */
}
```


Trade-off: the accumulator is now 64 bits, which doubles its register pressure on 32-bit systems. On 64-bit systems, no cost. The final cast `(int)(total / n)` narrows the average back to `int`, which is safe if all input values fit in `int` (because the average of values in some range is within the same range).


The fix to (2): explicit check, as added above.


A more thorough fix that handles both:


```
#include &#x3C;stdint.h>
#include &#x3C;stddef.h>

int compute_average(const int *values, size_t n) {
    if (n == 0) return 0;        /* or signal undefined-average */
    int64_t total = 0;
    for (size_t i = 0; i &#x3C; n; i++) {
        total += values[i];
    }
    return (int)(total / (int64_t)n);
}
```


Marek would note that for a true Postgres patch, the "signal error" path matters — Postgres has well-defined error-reporting conventions (`ereport`). Marek would integrate with those rather than silently returning 0 on empty input.


### Think Deeper


**Q1.** C's integer type system has been criticized for forty years as needlessly complex. C23 added `_BitInt(N)` and `&#x3C;stdckdint.h>` as partial mitigations. Argue both sides: is the underlying complexity (integer promotion, usual arithmetic conversions, signed-vs-unsigned UB) *worth keeping* or *worth replacing* in a hypothetical C2X3 standard? If replacing, what would the replacement look like?


**Discussion:** A good answer engages with the historical rationale and the modern alternatives.


*The case for keeping.* C's integer model was designed for hardware diversity. Integer promotion to `int` exists because on the PDP-11 and similar machines, `int` was the natural register width and other types had to be loaded with explicit conversion. The usual arithmetic conversions standardize what was previously machine-dependent behavior. Signed-overflow-as-UB exists because it lets the compiler optimize loop induction variables and arithmetic in ways that match the natural integer behavior on most CPUs. Removing these features would either reduce performance (forcing the compiler to be more conservative) or require a full type-system replacement (which would no longer be C).


*The case for replacing.* The integer model is the source of Lie #3, Lie #4, and a long list of CVE-shaped bugs. The behavior of mixed signedness in comparisons is counter-intuitive to almost every programmer who encounters it. The promotion-to-int trap with small unsigned types is a constant source of bugs. The complexity does not buy proportional benefit in 2026 hardware (which is overwhelmingly two's-complement, where signed wrap-around could be defined without performance loss on most targets).


*What a replacement might look like.* Some plausible alternatives:


1. *Make signed overflow defined* (e.g., as wrap-around or saturation), losing some optimizer license. Rust took this path: in debug builds, overflow panics; in release builds, it wraps; in `wrapping_add` / `checked_add` / `saturating_add` it is explicit.
2. *Remove integer promotion*, requiring all arithmetic to be in the operand types. Operands of different types must be explicitly converted. Rust takes this path: there is no implicit conversion between integer types.
3. *Eliminate the signedness×width grid in favor of bit-precise types only.* `_BitInt(N)` becomes the only integer type. This is roughly Zig's direction with `i32`, `u32`, `usize`, etc.


*What a working C programmer should take from this exercise.* The model is here to stay in C itself. C2X3 might add features but will not remove the core. The defense is to use `&#x3C;stdint.h>` for width discipline, `&#x3C;stdckdint.h>` for overflow detection, `_BitInt(N)` for cases where bit-precision matters, and to internalize the promotion rules well enough to predict the compiler's view. Languages downstream of C (Rust, Zig) have made the alternative choices; their existence is the evidence that C's choices have costs.


**Q2.** Sigrid's discipline is "every integer type explicit." Argue both that her discipline is overkill for non-safety-critical code, and that her discipline is the right default for *all* C code in 2026. Then state when each position wins.


**Discussion:** A balanced answer.


*The case that Sigrid's discipline is overkill for non-safety-critical code.* In an application-layer program that handles small inputs, the integer-type ambiguity rarely manifests. The cost of writing `uint32_t` instead of `int` is small; the cost of writing `_BitInt(40)` instead of `uint64_t` is substantial (readability, ABI portability, compiler-support concerns). For a script-like utility, `int` is fine, `size_t` for sizes, and the rest of the type universe is rarely visited.


*The case that her discipline is the right default for all C code.* Every CVE that resulted from Lie #3 or Lie #4 was in code where someone "did not need" to think carefully about integer types. The cost of writing `uint32_t` instead of `int` is *one extra character per type declaration*, which is a vanishingly small cost in any non-trivial codebase. The benefit (catching integer-width bugs at compile time, making the code's intent clear, avoiding implicit promotion surprises) is substantial. The discipline is also cumulative: a codebase where all integer types are explicit is easier to audit, easier to port, easier to maintain.


*When each position wins.* Sigrid's discipline wins in:


- Code that handles untrusted input (where Lie #4 narrowing is exploitable).
- Code that ships to production for many years (where the maintenance benefit compounds).
- Code that must port to platforms with different `int` width.
- Any code touching FFI boundaries.


The "overkill" position wins in:


- Throwaway prototypes (lifetime under a day).
- Very small programs (under 100 lines) where the type discipline overhead is large relative to the program.
- Educational code where simplicity of presentation matters more than rigor.


The book's position is closer to Sigrid's. The cultural shift is to default to explicit types, with `int` as the exception (for small known-bounded integers) rather than the rule.


## Chapter Summary


This chapter built the integer-type model for modern C. We laid out the width × signedness grid, with the fixed-width types from `&#x3C;stdint.h>` as the recommended default. We saw integer promotion and the usual arithmetic conversions in detail, including the catastrophic Rule 5 (mixed-signedness comparison converts to unsigned). We saw Lie #3 (signed overflow as UB) and Lie #4 (implicit narrowing at boundaries) in their integer-type homes, with `&#x3C;stdckdint.h>` and explicit checked conversions as the modern fixes.


C23's `_BitInt(N)` arrived as the bit-precise type for cases where width is part of the design — Sigrid's hardware-register modeling, Tomás's capacity arithmetic, cryptographic primitives. `&#x3C;stdckdint.h>` arrived as the checked-arithmetic header. `&#x3C;stdbit.h>` arrived as the standardized bit-manipulation set. Together they make the Era 3 idioms of Thread B's hash table possible: every operation that can fail has a check, every conversion has explicit width.


Sigrid took the lead voice in this chapter. Her Beacon Avionics MISRA C codebase is the context for the discipline. The "what Sigrid cannot do" sidebar listed the MISRA constraints that shape her style.


Chapter 5 picks up floating point. The IEEE 754 story is its own world of UB and surprise, with `-ffast-math` as the loudest footgun. Chapter 6 returns to pointers and arrays with Marek's voice on three decades of pointer-style strata. Chapter 7 is Sigrid's domain again, with strings and the `strncpy` trap (Lie #2). Chapter 8 develops the memory model and aliasing — Lie #1 in depth.


The integer story in this chapter feeds every subsequent chapter. When you write `size_t i` in a loop in Chapter 16's atomics code, or `Py_ssize_t length` in Chapter 15's FFI code, or `unsigned _BitInt(64)` in Chapter 17's lock-free freelist, you are exercising what Chapter 4 built.


---


*Next chapter: Floating Point and What C Does with IEEE 754.*

© Socratopia — socratopia.app← PreviousReading C Like a Compiler — Undefined Behavior, the As-If Rule, and the Optimizer's PowerNext →Floating Point and What C Does with IEEE 754•*The Era 3 hash table does capacity math with checked arithmetic and writes every width explicitly — that's modern C's profile. Next chapter we switch tracks into floating point and the IEEE 754 story.

Download FreeSocratopia · No reading required · No language barrier