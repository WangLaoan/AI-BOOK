# Chapter 9: The Standard Library in 2026 — C23 Additions and the Availability Matrix


A junior on Sigrid's team writes a new module and asks Sigrid which compiler features to use. Sigrid pulls up the availability matrix the team keeps in their wiki. It lists every C23 feature against the team's three target compilers, clang 17, GCC 13, and the qualified analyzer that backs their certification work. Some features are green across all three; some are green in clang and yellow in GCC; some are red across the board because the qualified analyzer does not yet recognize them.


The honest reality of writing C23 code in 2026 is that not every feature is available everywhere. This chapter is the honest map. We will go through the headline C23 additions, the support state across mainstream compilers as of 2026-05, and the recommended fallback for each. The map is dated; the chapter recommends rebuilding it whenever you start a new project.


## 9.1 The C23 Headline Additions


C23 (formally ISO/IEC 9899:2024, published in late 2024) is the largest C revision since C11. Its theme: usability, modernity, and selective borrowing from C++ where the borrowing does not break C's spirit.


The headline features in rough order of frequency-of-use:


1. **`&#x3C;stdckdint.h>`**, checked integer arithmetic (Chapter 4).
2. **`&#x3C;stdbit.h>`**, standardized bit-manipulation functions.
3. **`&#x3C;threads.h>` improvements**, atomic types and threads stabilized (Chapter 16).
4. **Attributes**: `[[nodiscard]]`, `[[deprecated]]`, `[[fallthrough]]`, `[[maybe_unused]]`, `[[noreturn]]` (in attribute form).
5. **`nullptr`**, a typed null pointer constant.
6. **`constexpr` on object definitions**, compile-time constant evaluation for objects (not functions, unlike C++).
7. **`_BitInt(N)`**, bit-precise integer types (Chapter 4).
8. **`auto`**, type deduction for initialized declarations.
9. **`typeof`**, query the type of an expression.
10. **`u8` string literal type**, `char8_t` for explicit UTF-8.
11. **Binary integer literals**, `0b1010` notation.
12. **Digit separators**, `1'000'000` for readability.
13. **`#elifdef`, `#elifndef`**, convenience preprocessor directives.
14. **Improved `[[deprecated]]` and `[[nodiscard]]` with messages**.


We cover the most consequential below. Chapter 4 covered the integer-arithmetic features; this chapter covers the rest, with attention to availability.


## 9.2 Attributes: The Quiet Productivity Boost


C23 standardized the attribute syntax `[[attribute]]`, which had been a GCC/clang extension `__attribute__((attribute))` for thirty years. The double-bracket syntax is borrowed from C++.


### `[[nodiscard]]`


Mark a function whose return value should not be ignored:


```
[[nodiscard]]
int allocate_handle(struct Pool *p);
```


If the caller writes `allocate_handle(p);` and discards the return, the compiler issues a warning. The attribute is especially valuable for error-returning functions where ignoring the return value silently masks failure.


C23 added the optional message form:


```
[[nodiscard("must check for allocation failure")]]
int allocate_handle(struct Pool *p);
```


The message appears in the warning. For library APIs with non-obvious return semantics, the message is useful.


Availability: clang 17+, GCC 13+, MSVC has its own `_Check_return_` annotation. The C23 spelling is widely available in 2026.


### `[[deprecated]]`


Mark a function (or type, or variable) as deprecated. Callers see a deprecation warning:


```
[[deprecated("use snprintf instead")]]
int sprintf(char *str, const char *format, ...);
```


This is the modern equivalent of the GCC `__attribute__((deprecated))`. Useful for evolving APIs.


Availability: clang 17+, GCC 13+.


### `[[fallthrough]]`


Mark a `switch` case that intentionally falls through to the next case:


```
switch (x) {
case 0:
    handle_zero();
    [[fallthrough]];
case 1:
    handle_one();
    break;
}
```


Without `[[fallthrough]]`, modern compilers (with `-Wimplicit-fallthrough` enabled) warn that the missing `break` may be a bug. The attribute signals intent.


Availability: clang 17+, GCC 13+.


### `[[maybe_unused]]`


Suppress warnings about unused variables or parameters:


```
void callback(void *userdata, [[maybe_unused]] int unused_arg) {
    /* implementation does not use unused_arg, but signature is fixed */
}
```


Cleaner than the older idiom of `(void)unused_arg;` in the function body.


Availability: clang 17+, GCC 13+.


### `[[noreturn]]`


Replaces the C11 `_Noreturn` keyword with attribute syntax:


```
[[noreturn]]
void fatal_error(const char *msg);
```


Both spellings are valid in C23; the attribute form is the recommended new style.


## 9.3 `nullptr` — A Typed Null


Historically, `NULL` is defined as `((void *)0)` (or sometimes `0`, depending on the implementation). The first form has issues in variadic-argument contexts:


```
execl("/bin/ls", "ls", NULL);   /* if NULL is ((void*)0), this is correct */
                                  /* if NULL is 0 (int), the call is buggy */
```


`execl` expects a `char *` terminator. On most platforms, `(void *)0` and `(char *)0` have the same representation, but the standard does not require this. The historical `NULL` is portable only if you know your platform's definition.


C23 introduced `nullptr` (borrowed from C++) as a typed null pointer constant:


```
execl("/bin/ls", "ls", nullptr);
```


`nullptr` has type `nullptr_t`, which is implicitly convertible to any pointer type but is *not* implicitly convertible to an integer type (unlike the historic `0` form). It avoids the variadic ambiguity.


In new code, prefer `nullptr` over `NULL`. For compatibility, the old `NULL` continues to work.


Availability: clang 17+, GCC 14+, MSVC has it for C++ but C support varies.


## 9.4 `constexpr` for Objects


C23's `constexpr` is *narrower* than C++'s. C23 allows `constexpr` on *object definitions* only, not on functions, not on parameters, not in any other position:


```
constexpr int max_size = 1024;        /* OK: compile-time constant object */
constexpr double pi = 3.14159;        /* OK */

/* NOT allowed in C23: */
/* constexpr int square(int x) { return x * x; }   &#x3C;-- C++ only */
```


The use case is *named compile-time constants*. The historic patterns were `#define` (preprocessor, no type checking) or `static const` (type-checked but technically not a constant expression in all contexts). `constexpr` gives you both: type-checked compile-time constants usable in array sizes, case labels, and other constant-expression contexts.


```
constexpr size_t buffer_size = 4096;
char buffer[buffer_size];     /* OK: buffer_size is a constant expression */
```


LLMs trained on C++ corpora *hallucinate* `constexpr` functions in C. This is the "C++-features-that-aren't-in-C" hazard family. If you see an LLM produce `constexpr int factorial(int n) { ... }` in C code, reject it. The function syntax is C++-only.


Availability: clang 17+, GCC 14+. MSVC partial.


## 9.5 `auto` and `typeof`


C23 added `auto` for type deduction (a recycled keyword, `auto` was always in C as a storage class, but rarely used):


```
auto x = 42;                 /* x is int */
auto y = 3.14;               /* y is double */
auto p = &#x26;x;                 /* p is int * */
```


`auto` works only with an initializer, and the deduced type is the type of the initializer expression after the usual conversions.


`typeof(expr)` returns the type of `expr` (without evaluating it):


```
int x = 5;
typeof(x) y = 10;            /* y is int */
typeof(x + 1.0) z = 0.0;     /* z is double (the type of x + 1.0) */
```


`typeof` was a GCC/clang extension for decades; C23 standardizes it. C23 also adds `typeof_unqual`, which strips qualifiers (`const`, `volatile`) from the type.


Use cases:


- *Generic macros* (with `_Generic` from C11, plus `typeof`): write macros that dispatch on type without needing the type's name.
- *Smart `swap` macros*: `#define SWAP(a, b) do { typeof(a) tmp = (a); (a) = (b); (b) = tmp; } while (0)`.
- *Refactor safety*: declare a variable with the same type as something else, so changing the original type updates the dependent.


Availability: clang 17+, GCC 13+.


## 9.6 Binary Literals and Digit Separators


Binary literals: `0b1010` (decimal 10). Useful for bit-manipulation code:


```
uint8_t flags = 0b00001100;   /* clearer than 0xC */
```


Digit separators: a single quote between digits, for readability. The quote does not affect the value:


```
uint64_t big = 1'000'000'000;
uint32_t addr = 0xDEAD'BEEF;
double pi = 3.141'592'653;
```


Both are syntactic convenience. They survive into the binary unchanged.


Availability: clang 17+, GCC 13+.


## 9.7 The C23 Availability Matrix (Datestamped 2026-05)


Here is the team's matrix that Sigrid pulls up. Datestamp it; revisit each project's matrix every six months.


| Feature | clang 17+ | GCC 13+ | MSVC (latest 2026) | Recommended Fallback |
|---|---|---|---|---|
| `&#x3C;stdckdint.h>` | Full | GCC 14+ | Partial | `__builtin_add_overflow` etc. |
| `&#x3C;stdbit.h>` | Full | GCC 14+ | None | `__builtin_popcount` etc. |
| `_BitInt(N)` | Full (up to roughly 8 million bits) | Partial (limited widths) | None | use `&#x3C;stdint.h>` types |
| `&#x3C;threads.h>` | Partial (Linux/macOS, not macOS libc++ in some configs) | Full | None (use Win32 or pthreads via vcpkg) | pthreads + atomics |
| `&#x3C;stdatomic.h>` | Full | Full | C11 mode only | use the atomics by C11 spelling |
| `[[nodiscard]]` | Full | Full | Partial (`_Check_return_`) | `__attribute__((warn_unused_result))` |
| `[[deprecated]]` | Full | Full | `__declspec(deprecated)` | `__attribute__((deprecated))` |
| `[[fallthrough]]` | Full | Full | Partial | `/* fallthrough */` comment |
| `[[maybe_unused]]` | Full | Full | Partial | `(void)var;` |
| `[[noreturn]]` (attribute) | Full | Full | `_Noreturn` keyword | use `_Noreturn` |
| `nullptr` | Full | GCC 14+ | C++ only; C support coming | use `((void *)0)` |
| `constexpr` (on objects) | Full | GCC 14+ | None | use `static const` or `#define` |
| `auto` (deduction) | Full | GCC 13+ | None | spell out the type |
| `typeof`, `typeof_unqual` | Full | Full (GCC always had `typeof`) | None | spell out the type |
| `u8` string literals (char8_t) | Full | Full | Partial | use `unsigned char[]` |
| Binary literals (`0b1010`) | Full | Full | Partial | use `0xA` (hex) |
| Digit separators (`1'000`) | Full | Full | Partial | use `1000` |
| `#elifdef` / `#elifndef` | Full | Full | Partial | use `#elif defined(X)` |


"Full" means the feature works as specified. "Partial" means some configurations or some flag combinations support it. "None" means not yet available.


The matrix tells Sigrid which features she can use freely (across all targets) versus which require feature-detection macros. For her qualified-toolchain context, the qualified analyzer is the lagging compiler; she avoids features it does not recognize.


## 9.8 The Era 3 Hash Table in Full


Chapters 4 and 6 showed pieces of Thread B's Era 3 hash table. Here is the full implementation, written in C23 with the headline features used:


```
#include &#x3C;stdint.h>
#include &#x3C;stdckdint.h>
#include &#x3C;stdbit.h>
#include &#x3C;stdbool.h>
#include &#x3C;stdlib.h>
#include &#x3C;string.h>

constexpr size_t HT_INITIAL_CAPACITY = 16;
constexpr size_t HT_MAX_LOAD_PERCENT = 75;

struct Entry {
    uint64_t key;
    void    *value;
    uint8_t  occupied;
};

struct HashTable {
    struct Entry *entries;
    unsigned _BitInt(64) capacity;   /* always a power of 2 */
    unsigned _BitInt(64) count;
};

[[nodiscard]]
struct HashTable *ht_new(void) {
    struct HashTable *ht = malloc(sizeof *ht);
    if (ht == nullptr) return nullptr;
    ht->capacity = (unsigned _BitInt(64))HT_INITIAL_CAPACITY;
    ht->count = (unsigned _BitInt(64))0;
    ht->entries = calloc((size_t)ht->capacity, sizeof *ht->entries);
    if (ht->entries == nullptr) {
        free(ht);
        return nullptr;
    }
    return ht;
}

static [[nodiscard]] bool
ht_rehash(struct HashTable *ht, unsigned _BitInt(64) new_capacity) {
    struct Entry *new_entries = calloc((size_t)new_capacity, sizeof *new_entries);
    if (new_entries == nullptr) return false;
    unsigned _BitInt(64) mask = new_capacity - 1u;
    for (unsigned _BitInt(64) i = 0u; i &#x3C; ht->capacity; i++) {
        if (ht->entries[i].occupied == 0u) continue;
        unsigned _BitInt(64) idx = (unsigned _BitInt(64))ht->entries[i].key &#x26; mask;
        while (new_entries[idx].occupied != 0u) {
            idx = (idx + 1u) &#x26; mask;
        }
        new_entries[idx] = ht->entries[i];
    }
    free(ht->entries);
    ht->entries = new_entries;
    ht->capacity = new_capacity;
    return true;
}

[[nodiscard]]
bool ht_insert(struct HashTable *ht, uint64_t key, void *value) {
    /* Check load factor; resize if necessary */
    unsigned _BitInt(64) load_threshold;
    if (ckd_mul(&#x26;load_threshold, ht->capacity,
                (unsigned _BitInt(64))HT_MAX_LOAD_PERCENT)) {
        return false;  /* capacity arithmetic overflowed */
    }
    if (ht->count * 100u >= load_threshold) {
        unsigned _BitInt(64) new_capacity;
        if (ckd_mul(&#x26;new_capacity, ht->capacity, (unsigned _BitInt(64))2u)) {
            return false;
        }
        if (!ht_rehash(ht, new_capacity)) return false;
    }

    unsigned _BitInt(64) mask = ht->capacity - 1u;
    unsigned _BitInt(64) idx = (unsigned _BitInt(64))key &#x26; mask;
    while (ht->entries[idx].occupied != 0u) {
        if (ht->entries[idx].key == key) {
            ht->entries[idx].value = value;  /* update existing */
            return true;
        }
        idx = (idx + 1u) &#x26; mask;
    }
    ht->entries[idx].key = key;
    ht->entries[idx].value = value;
    ht->entries[idx].occupied = 1u;
    ht->count++;
    return true;
}

[[nodiscard]]
void *ht_lookup(const struct HashTable *ht, uint64_t key) {
    unsigned _BitInt(64) mask = ht->capacity - 1u;
    unsigned _BitInt(64) idx = (unsigned _BitInt(64))key &#x26; mask;
    while (ht->entries[idx].occupied != 0u) {
        if (ht->entries[idx].key == key) {
            return ht->entries[idx].value;
        }
        idx = (idx + 1u) &#x26; mask;
    }
    return nullptr;
}

void ht_free(struct HashTable *ht) {
    if (ht == nullptr) return;
    free(ht->entries);
    free(ht);
}
```


Notice the discipline:


- `constexpr` for compile-time constants `HT_INITIAL_CAPACITY` and `HT_MAX_LOAD_PERCENT`.
- `unsigned _BitInt(64)` for capacity arithmetic, no implicit promotion, no signed overflow risk.
- `ckd_mul` for capacity multiplication, overflow is detected, not invoked.
- `[[nodiscard]]` on functions returning allocation success/failure.
- `nullptr` instead of `NULL`.
- Power-of-2 capacity throughout, validated by `stdc_has_single_bit` (in real code; omitted here for brevity).


The code reads like modern systems C. It compiles under clang 17 cleanly. Under GCC 14, the `_BitInt(N)` and `&#x3C;stdckdint.h>` parts may need fallback. Under MSVC, more fallbacks are required.


## 9.9 Sigrid's Position on C23


Sigrid uses C23 *selectively*. Her qualified toolchain in 2026 supports a subset:


- *Attributes*: yes, all five are recognized.
- *`_BitInt(N)`*: yes, for hardware register modeling.
- *`&#x3C;stdckdint.h>`*: yes, for capacity math.
- *`nullptr`*: no, the qualified analyzer is still on a pre-C23 dialect. Use `(void *)0` defined as a project macro.
- *`constexpr`*: no, analyzer does not support yet.
- *`auto`*: no, explicit types are required by MISRA anyway.
- *`&#x3C;threads.h>`*: no, embedded RTOSes have their own threading APIs that the qualified analyzer understands.


Her wiki lists each feature with the team's adoption decision and the rationale. New team members read it on day one. New C23 features get reviewed when the qualified toolchain updates.


### Common Misconception: "C23 is the language; if my compiler accepts `-std=c23`, the new features all work"


A C23 flag turns on the *language* but not necessarily the *library*. `_BitInt(N)`, `[[nodiscard]]`, `nullptr` are compiler-side features that ship with the compiler. `&#x3C;stdckdint.h>`, `&#x3C;stdbit.h>`, `__has_c_attribute`, and the new format specifiers in `printf` live in libc, and the libc on a given target may lag the compiler by a year or more (especially on macOS, Windows, and embedded toolchains). The defense is the availability matrix in §9.5 plus `#if defined(__STDC_VERSION__) &#x26;&#x26; __STDC_VERSION__ >= 202311L` plus `#if __has_include(&#x3C;stdckdint.h>)` — *use* C23 only when both the compiler *and* the library on every targeted platform support the specific feature. The fallback macro stays in the build even after the matrix turns green, until every long-lived deployment has the new libc.


## 9.X Exercises


### Concept Check


**Q1.** What does `[[nodiscard]]` do, and when should you use it?


**Answer:** `[[nodiscard]]` is an attribute applied to a function (or type) that causes the compiler to issue a warning when the function's return value is discarded by the caller. Use it on functions where ignoring the return is almost certainly a bug, typically functions that return error codes, allocation handles, or other values whose use is essential. Adding `[[nodiscard("must check for allocation failure")]]` provides a custom message in the warning.


**Q2.** How does C23's `constexpr` differ from C++'s?


**Answer:** C23's `constexpr` applies *only* to object definitions (variables). C++'s `constexpr` additionally applies to functions, allowing compile-time evaluation of function calls. So `constexpr int max = 100;` is valid in both, but `constexpr int square(int x) { return x * x; }` is C++-only. This is the most common "C++-features-that-aren't-in-C" hallucination from LLMs trained on mixed corpora.


**Q3.** Why is `nullptr` preferred over `NULL` in C23?


**Answer:** `nullptr` has a typed value (type `nullptr_t`) that converts implicitly to any pointer type but not to integer types. This makes it safe in variadic-function contexts (`execl(..., nullptr);` is unambiguous), where the historical `NULL` (often `((void *)0)`, sometimes `0`) can be ambiguous. `nullptr` also reads more cleanly and matches the C++ usage that many C programmers are familiar with.


**Q4.** What is `_BitInt(N)`, and what problem does it solve?


**Answer:** `_BitInt(N)` is a C23 bit-precise integer type of exactly N bits. Crucially, it does not participate in integer promotion (the "small unsigned promoted to signed int" trap from Chapter 4 does not apply to `_BitInt`). It solves two problems: (1) modeling hardware registers and data layouts that have specific non-power-of-2 widths, and (2) avoiding the implicit promotion surprises when doing arithmetic on small types.


### Application Problems


**Q1.** Tomás wants to use C23 features in his llama.cpp-fork inference kernel. The project targets clang 17 (default development) and GCC 14 (CI verification). It does not target MSVC. Recommend which C23 features Tomás can adopt freely, and propose a fallback strategy for `_BitInt` and `&#x3C;stdckdint.h>`.


**Answer:** Based on the 2026-05 availability matrix:


*Adopt freely* (full support in both clang 17+ and GCC 14+):


- All five attributes: `[[nodiscard]]`, `[[deprecated]]`, `[[fallthrough]]`, `[[maybe_unused]]`, `[[noreturn]]`.
- `nullptr` (GCC 14+ supports it).
- `&#x3C;stdckdint.h>` (GCC 14+ supports it).
- `&#x3C;stdbit.h>` (GCC 14+).
- `constexpr` for objects (GCC 14+).
- `auto` deduction.
- `typeof` / `typeof_unqual`.
- `u8` string literals.
- Binary literals (`0b...`).
- Digit separators (`1'000`).
- `#elifdef` / `#elifndef`.


*Adopt with care*:


- `_BitInt(N)`: clang supports up to roughly 8 million bits; GCC 14's support is partial (limited widths). For widths supported by both (e.g., `_BitInt(32)`, `_BitInt(64)`, `_BitInt(128)` on the platforms where both compilers handle it), use it. For exotic widths (like `_BitInt(40)`), test on both compilers; fall back if not supported.
- `&#x3C;threads.h>`: clang's support varies on macOS due to libc++ vs libstdc++ differences. If targeting macOS as well, prefer pthreads directly or use a wrapper macro.


*Fallback strategy* for `_BitInt(N)` and `&#x3C;stdckdint.h>`:


Create a portability header:


```
/* portability.h */

#if defined(__has_include) &#x26;&#x26; __has_include(&#x3C;stdckdint.h>)
  #include &#x3C;stdckdint.h>
#else
  /* Fallback using __builtin_*_overflow (GCC and clang have these) */
  #define ckd_add(r, a, b)  __builtin_add_overflow((a), (b), (r))
  #define ckd_sub(r, a, b)  __builtin_sub_overflow((a), (b), (r))
  #define ckd_mul(r, a, b)  __builtin_mul_overflow((a), (b), (r))
#endif

/* For _BitInt, define type aliases that fall back to uint64_t on
   compilers that don't support the exact width needed */
#if defined(__BITINT_MAXWIDTH__)
  #define BITINT64 unsigned _BitInt(64)
#else
  #define BITINT64 uint64_t   /* gives up the no-promotion guarantee */
#endif
```


Then use `BITINT64` and `ckd_*` throughout the codebase. The macro layer makes the fallback explicit and isolated.


**Q2.** Marek finds the following code in a 2018 Postgres patch. He needs to modernize it to C23 idioms where they make sense, without breaking the patch's behavior.


```
#define MAX_TUPLES 1024
#define UNUSED(x) ((void)(x))

static int
process_tuple(struct Tuple *t, void *context, int verbose)
{
    UNUSED(verbose);
    if (t == NULL) return -1;
    if (t->count > MAX_TUPLES) return -2;
    /* ... process ... */
    return 0;
}
```


Identify which C23 features improve this code and rewrite it.


**Answer:** Several C23 improvements available:


- `MAX_TUPLES` can become `constexpr size_t` instead of `#define`. This gives type safety.
- `UNUSED(x)` can be replaced with `[[maybe_unused]]` on the parameter directly.
- `NULL` can become `nullptr`.
- `[[nodiscard]]` should be added so callers cannot ignore the error code.
- Return type could become an enum for clarity.


Modernized:


```
constexpr size_t MAX_TUPLES = 1024;

enum ProcessResult {
    PROCESS_OK = 0,
    PROCESS_ERR_NULL = -1,
    PROCESS_ERR_OVERFLOW = -2,
};

[[nodiscard]]
static enum ProcessResult
process_tuple(struct Tuple *t, void *context, [[maybe_unused]] int verbose)
{
    if (t == nullptr) return PROCESS_ERR_NULL;
    if (t->count > MAX_TUPLES) return PROCESS_ERR_OVERFLOW;
    /* ... process ... */
    return PROCESS_OK;
}
```


Behavior is preserved: same comparisons, same return values (now encoded as enum constants matching the original integer values). Improvements: type-safe constants, no preprocessor macros for variable suppression, attribute-marked unused parameter, mandatory return-value check.


Marek's review note: he would keep the original `#define MAX_TUPLES` if the value is used in array sizes in headers that mix with older compilers; `constexpr size_t` is only a constant expression in C23-aware compilers. For mixed-era code, the `#define` is still safest.


**Q3.** Write a portability macro `BITINT_OR_FALLBACK(N, fallback_type)` that resolves to `_BitInt(N)` when the compiler supports it for that width, and to `fallback_type` otherwise. Demonstrate usage for a 40-bit register type and a 64-bit capacity type.


**Answer:**


The macro lives at the preprocessor layer (selecting a type *name*, not a `_Generic` expression — `_Generic` yields an expression, not a type, and cannot be used in a `typedef`):


```
/* portability.h */

/* Detect _BitInt support via __BITINT_MAXWIDTH__ (defined by clang and GCC
   when _BitInt is available). Compare against the requested width: if the
   compiler can express _BitInt(N), use it; otherwise fall back. */

#if defined(__BITINT_MAXWIDTH__) &#x26;&#x26; (__BITINT_MAXWIDTH__ >= 128)
  #define BITINT_OR_FALLBACK(N, fallback_type) unsigned _BitInt(N)
#else
  #define BITINT_OR_FALLBACK(N, fallback_type) fallback_type
#endif

typedef BITINT_OR_FALLBACK(40, uint64_t) reg40_t;
typedef BITINT_OR_FALLBACK(64, uint64_t) capacity_t;
```


A stricter variant uses `_Static_assert` to surface "this width is not supported on this toolchain" at compile time, so that a build silently falling back to `uint64_t` does not hide the loss of the no-promotion guarantee:


```
#if defined(__BITINT_MAXWIDTH__)
  _Static_assert(__BITINT_MAXWIDTH__ >= 128,
                 "this codebase requires _BitInt(128) support");
#endif
```


Usage:


```
reg40_t hw_register = (reg40_t)0x1234567890ULL;
capacity_t cap = (capacity_t)1024u;
```


The macro lets new code use `_BitInt` where supported and fall back to `uint64_t` (losing the no-promotion guarantee but maintaining functional correctness) elsewhere.


A real production usage would also document which fields are size-constrained (`reg40_t` truly stores only 40 bits of meaningful data; the upper bits in the fallback `uint64_t` are zero) and provide accessor macros that mask appropriately.


### Think Deeper


**Q1.** C23 borrowed several features from C++ (`nullptr`, attributes, `constexpr`, `auto`). Argue whether this borrowing is healthy for C, or whether it pushes C toward becoming "C++ minus templates." Where is the line between adopting good ideas and losing C's identity?


**Discussion:** A balanced answer.


*The case that the borrowing is healthy.* The borrowed features each solve a specific C-language problem:


- `nullptr` fixes the variadic-NULL ambiguity, a real bug source.
- Attributes provide a standardized syntax for annotations that GCC/clang had as extensions.
- `constexpr` (on objects) gives type-checked named constants, replacing `#define` for the common case.
- `auto` reduces verbosity when the type is obvious from the initializer.


None of these features change C's fundamental shape (no templates, no overloading, no inheritance, no namespaces). They are quality-of-life improvements within C's existing model.


*The case that the borrowing erodes identity.* C's appeal has been minimality. The language is small enough to learn deeply in a few weeks; the standard library is small enough to know completely. Each borrowed feature adds complexity. Some critics argue:


- `nullptr` introduces a new type (`nullptr_t`), expanding the type system.
- Attributes are an out-of-band annotation system that is hard for parsers and tooling.
- `constexpr` is a confusing partial subset of the C++ feature; programmers familiar with C++ will expect more than C provides.
- `auto` deduction makes code less self-documenting (the reader must understand the initializer's type).


*Where the line is.* The line might be drawn at *operations on types*. C's core is "operations on values"; types are tags that say what shape the values have. C++ adds operations *on types* (templates, traits, type-class-like reasoning). If C2X3 added templates or significant template-like features, that would cross the line. The current borrowings — `nullptr`, attributes, `constexpr`, `auto`, `typeof` — stay on the value-operations side.


*A working programmer's takeaway.* Use the new C23 features where they help. Do not pretend C is C++. The features borrowed are useful additions; the features not borrowed (templates, classes, exceptions) are absences by design. The book's recommendation is to adopt the C23 features selectively, matching availability to your toolchain.


**Q2.** The availability matrix in this chapter is datestamped 2026-05. Speculate on what the matrix will look like in 2028. Which features will reach "Full" support across all major compilers, and which will still be lagging? What does this predict for how C23 code will read in 2028?


**Discussion:** Several reasonable forecasts.


*Likely full-support features in 2028.* By 2028 (two years after this matrix), MSVC will have caught up on most C23 features that have shipped in their C++ compilers — attributes, `nullptr`, `constexpr` on objects, `auto`, `typeof`. Clang and GCC will be on later versions (clang 20+, GCC 16+); their support will be uniform.


*Still-lagging in 2028.* `_BitInt(N)` is the wildcard. GCC's partial support has been slow to mature; some widths may still produce warnings or fall back to wider integer types. MSVC may or may not adopt `_BitInt`. `&#x3C;threads.h>` will probably still have macOS quirks because Apple's libc++ team prioritizes C++ over C. Specialized features (`stdc_has_single_bit`, `&#x3C;stdbit.h>` more broadly) may have full support but with subtle codegen differences.


*Qualified toolchains.* The qualified analyzers used in safety-critical contexts (Frama-C, MISRA-compliant compilers, certified clang variants) will lag the most. Sigrid's team in 2028 will still be working with a qualified analyzer that recognizes maybe C17 plus the most stable C23 attributes — and will treat anything more recent as experimental.


*What this predicts for code in 2028.* New code that targets modern compilers freely uses C23. The pattern:


```
constexpr size_t MAX = 1024;
[[nodiscard]] auto allocate(size_t n) -> void *;
```


becomes natural. The `constexpr`, `[[nodiscard]]`, `auto` are all standard. The "this looks like C++" objection fades as the features become familiar.


Code that targets diverse compilers (libraries, kernels, embedded) maintains compatibility headers for the lagging features. The pattern of "if available, use the standard form; else, fall back" remains, but the fallback paths get shorter.


*A working programmer's takeaway.* Date-stamp your availability matrix. Revisit every six to twelve months. Expect the lagging features (`_BitInt`, `&#x3C;threads.h>` corner cases) to take longer than the headline features to reach full support. Plan for portability layers in any code that ships to multiple compiler targets.


## Chapter Summary


This chapter mapped the C23 standard library and language additions as they exist in 2026-05. The headline features — `&#x3C;stdckdint.h>`, `&#x3C;stdbit.h>`, attributes, `nullptr`, `constexpr` for objects, `_BitInt(N)`, `auto`, `typeof`, binary literals, digit separators — are mostly supported in clang 17+ and GCC 14+, partially in MSVC, and unevenly in qualified analyzers. The availability matrix is the project artifact that every codebase should maintain.


Thread B's Era 3 hash table appeared in full, demonstrating C23-idiomatic style: `constexpr` constants, `_BitInt(64)` capacity arithmetic, `ckd_mul` overflow detection, `[[nodiscard]]` on allocation functions, `nullptr` throughout.


The `constexpr` boundary between C and C++ landed in detail: C23 `constexpr` is on object definitions only; LLMs trained on mixed corpora regularly hallucinate `constexpr` functions, which is a flag for code review.


Sigrid's position appeared as a sidebar: she adopts C23 features selectively based on what her qualified toolchain supports, with the wiki matrix as the operational artifact.


Chapter 10 picks up allocation — `malloc`, `calloc`, `realloc`, `free`, allocator families — with Marek's voice on allocator surprises in long-lived production. Lies #5 and #6 (the LLM-favorite malloc-NULL-check and realloc-leak patterns) are that chapter's home. Chapter 11 covers stdio with discipline. Chapter 12 covers `errno` and error reporting, with Sigrid's voice again on errno-style reporting in a `noreturn`-free codebase. By the end of Part III, the standard library will feel like a known toolkit.


---


*Next chapter: malloc / calloc / realloc / free Honestly.*

© Socratopia — socratopia.app← PreviousThe Memory Model — Lifetime, Ownership, restrict, Aliasing, Type-Based Aliasing RulesNext →malloc / calloc / realloc / free Honestly•*Thread B's Era 3 hash table lands in full here with constexpr, _BitInt(64), ckd_mul, and nullptr throughout. Next chapter Marek shows how malloc actually bites in long-lived production—want to walk into Lies #5 and #6 with him?

Download FreeSocratopia · No reading required · No language barrier