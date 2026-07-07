# Chapter 6: Pointers, Arrays, and the Decay Story


Marek opens an editor on his Polestar PaaS workstation and starts reading a file last modified in 1997.


```
int
search(arr, n, key)
    int arr[];
    int n;
    int key;
{
    int i;

    for (i = 0; i &#x3C; n; i++)
        if (arr[i] == key)
            return i;

    return -1;
}
```


This is K&#x26;R-style function definition. Marek has not seen one in production code for over a decade, but it is still legal C, and his Postgres fork has them scattered through the legacy bits. The interesting thing for the present chapter is not the style of the function definition; it is the parameter declaration `int arr[]`.


A parameter declared as `int arr[]` is, by the rules of C, *not an array*. It is a `int *`, a pointer to int. The brackets are a courtesy to the reader, suggesting that the caller is passing an array, but the type the function actually receives is a pointer. `sizeof(arr)` inside the function returns the size of a pointer, not the size of the array.


A junior teammate, reading this code, may ask Marek: "If `arr` is a pointer, how does `arr[i]` work? Doesn't `[]` require an array?" Marek replies: "Pointer subscripting is just pointer arithmetic. `arr[i]` is *exactly equivalent* to `*(arr + i)`. The C standard defines `[]` in terms of `*` and `+`. An array decays to a pointer when used in most expression contexts, including being passed to a function. The brackets in `int arr[]` are syntactic, not semantic."


This chapter is about pointers and arrays in C, the decay rule that makes them confusable, the pointer arithmetic that powers them, and the `restrict` keyword that controls how the compiler reasons about pointer aliasing. Marek's voice carries this chapter, pointers across thirty years of style is his expertise, and the temporal-cultural strata of C show themselves in pointer usage more than anywhere else.


## 6.1 An Array Is Not a Pointer (Until It Decays)


The most common misunderstanding among programmers coming to C from other languages is "arrays are pointers in C." This is half-true and importantly false.


### What an array is


When you declare:


```
int arr[10];
```


You have created an *array of 10 `int`*. It occupies `10 * sizeof(int)` bytes of contiguous storage. The expression `arr` refers to this array. The expression `sizeof(arr)` is `40` (on a system with `sizeof(int) == 4`). The expression `&#x26;arr` is a pointer to the array, of type `int (*)[10]`.


### Where the pointer comes in


In most expression contexts (function arguments, arithmetic, indexing), the array name *decays* to a pointer to its first element. Specifically:


```
int arr[10];
int *p = arr;        /* arr decays to &#x26;arr[0], of type int * */
                      /* equivalent to: int *p = &#x26;arr[0]; */

func(arr);            /* arr decays to &#x26;arr[0] before being passed */
                      /* func receives an int *, not an int[10] */
```


The decay is automatic. The few contexts where it does *not* happen:


- `sizeof(arr)`, `sizeof` returns the size of the array, not the pointer.
- `&#x26;arr`, this gives a pointer to the entire array (`int (*)[10]`), not a pointer to the first element.
- The argument to `_Alignof` and similar operators.


So "an array is a pointer" is false: the types are different, `sizeof` behaves differently, the address-of operator behaves differently. "An array decays to a pointer when used as a value in an expression" is the precise truth.


### Definition: Array-to-Pointer Decay


In C, when an expression of array type appears in most contexts (as an operand of most operators, including being passed to a function), it is *implicitly converted* to a pointer to the array's first element. The conversion is called *array-to-pointer decay*. The exceptions are: the operand of `sizeof`, the operand of `_Alignof`, the operand of the unary `&#x26;` operator, and an array initializer for a character array.


In plain language: writing `arr` in most places is the same as writing `&#x26;arr[0]`. The array name is *not* a pointer, but it converts to one almost everywhere.


### Why this matters in function signatures


```
void func1(int arr[10]) { ... }   /* the [10] is ignored; this is int * */
void func2(int arr[]) { ... }     /* equivalent to int * */
void func3(int *arr) { ... }      /* explicitly int * */
```


All three function declarations are *identical*. The first two are syntactic sugar for the third. Inside the function, `sizeof(arr)` is the size of a pointer (8 bytes on 64-bit systems), not 40 bytes. You cannot recover the array length from the function parameter; you must pass the length separately:


```
void process(int *arr, size_t n) {
    /* now we know there are n elements */
}
```


This is *the* C idiom for passing arrays: pointer + length. Every C function that accepts an array follows this pattern. Forget it, and you have a buffer overflow waiting to happen.


### Common Misconception: "I can use `sizeof` to find out how many elements were passed to my function"


You cannot. Once the array decays at the function call site, the size information is lost. Inside the function, `sizeof(arr)` is the size of a pointer. Tools like `_Static_assert` cannot help; the size is genuinely not available at runtime through the parameter.


The only way to know the size is to pass it as a separate parameter, or to use a sentinel value (like the NUL terminator at the end of a C string).


## 6.2 Pointer Arithmetic


Pointer arithmetic in C is *scaled* by the size of the pointed-to type:


```
int arr[10];
int *p = arr;       /* p points to arr[0] */
p = p + 1;          /* p now points to arr[1]; the address increased by sizeof(int) */
p++;                 /* equivalent: p now points to arr[2] */
```


When you increment a pointer by an integer `k`, the address changes by `k * sizeof(*p)` bytes. The arithmetic respects the pointed-to type. This is why `char *` arithmetic is byte-granular (since `sizeof(char) == 1`) and why `int *` arithmetic is `sizeof(int)`-granular.


The same scaling applies to subtraction:


```
int arr[10];
int *p = &#x26;arr[5];
int *q = &#x26;arr[2];
ptrdiff_t diff = p - q;   /* diff is 3, not 3 * sizeof(int) */
```


`p - q` is the number of *elements* between the two pointers, not the number of bytes. The result type is `ptrdiff_t` (signed, from `&#x3C;stddef.h>`).


### One-past-the-end


The C standard defines a subtle but important rule: you may compute the address *one past the end* of an array, but you may not dereference it. `arr + 10` (for `arr` of size 10) is a valid pointer; `*(arr + 10)` is undefined behavior.


```
int arr[10];
int *end = arr + 10;     /* legal: one past the end */
for (int *p = arr; p != end; p++) {
    process(*p);          /* deref is safe; p &#x3C; end at each step */
}
```


The "iterate until end" idiom relies on the one-past-the-end rule. It is the C analog of C++'s `begin()` / `end()` iterators.


### Pointer arithmetic outside an array is UB


```
int arr[10];
int *p = arr + 11;       /* UB: even without dereferencing */
int *p2 = arr - 1;       /* UB */
```


The compiler is allowed to assume your pointer arithmetic stays within the array (or one past). This is *provenance*: the compiler tracks which allocation a pointer "belongs to."


## 6.3 Pointer Provenance


This is the rule that catches many programmers from other languages.


In C, every pointer has a *provenance*: the allocation it was created from. You may do arithmetic within that allocation (and one past), compare pointers within it, and dereference within it. You may *not* fabricate a pointer from arbitrary integer bits and dereference it as if it pointed into an allocation it was not created from.


```
int arr1[10], arr2[10];
int *p = arr1;
intptr_t addr = (intptr_t)p + 100;  /* offset into nothingland */
int *q = (int *)addr;
*q = 0;                              /* may or may not equal arr2[k] for some k; UB regardless */
```


This rule is enforced loosely by C implementations on flat-address-space hardware (where every byte has a unique address and provenance is invisible at the hardware level), but the compiler may use provenance for optimization. Modern clang and GCC track provenance through casts; pointers that "should" be unrelated (different allocations) may be optimized as if they cannot alias, even when the program contrives to make them point to the same address.


The CHERI architecture (capability hardware, deployed in some research and emerging in some Arm cores in 2026) enforces provenance at the hardware level: every pointer carries metadata about its capability, and accessing through a fabricated pointer traps. Code that worked on flat x86 may not work on CHERI.


The defensive rule: **stay within the provenance of the allocation that gave you the pointer**. Do not fabricate addresses. Do not cast integers to pointers and dereference them, unless the integer originated from a `uintptr_t` round-trip of a pointer from the same allocation.


## 6.4 The `restrict` Keyword


C99 added `restrict` as a hint to the compiler about pointer aliasing.


### What `restrict` means


A pointer declared `restrict` is a *contract from the programmer*: "For the duration of this pointer's scope, no other pointer will be used to access the same object." The compiler may use this to assume the `restrict` pointer's reads and writes do not interact with reads and writes through other pointers.


```
void add(int *restrict a, int *restrict b, int *restrict c, size_t n) {
    for (size_t i = 0; i &#x3C; n; i++) {
        c[i] = a[i] + b[i];
    }
}
```


By declaring `a`, `b`, `c` as `restrict`, the programmer promises the compiler that the three pointers do not alias. The compiler can then autovectorize aggressively: load 4 ints from `a`, 4 from `b`, add, store 4 to `c`, no need to check that a write to `c[i]` invalidates a future read from `a[i+1]`.


Without `restrict`, the compiler must conservatively assume the pointers may alias. If `c` is the same memory as `a`, then `c[0] = a[0] + b[0]` writes to `a[0]`, which would change the next iteration. The compiler emits non-vectorized scalar code to handle this case.


### Cost of lying with `restrict`


`restrict` is a contract. If the programmer declares `restrict` and the caller passes aliasing pointers anyway, the result is *undefined behavior*. The compiler optimized assuming the pointers don't alias; the optimized code produces wrong results when they do.


```
int arr[10];
add(arr, arr, arr, 10);   /* UB: violates the restrict contract */
```


The bug surfaces as wrong output, not as a crash. UBSan with `-fsanitize=restrict` (if available in your compiler version) catches some violations; static analysis (Chapter 19) is more reliable.


### When `restrict` matters


`restrict` is a performance optimization that the compiler uses to vectorize. It is *worth using* in hot inner loops on data the programmer knows is not aliasing, typically arrays passed from different allocations. It is *not worth using* on cold code, on pointers that may alias, or on code where vectorization is not the bottleneck.


A worked example from Marek's Postgres patch: a function summing values from one column and storing into another column never aliases (different memory regions), so `restrict` is correct and saves a measurable percentage in the hot path of bulk-update operations.


## 6.5 Three Decades of Pointer Style


Marek's experience: pointer style in C has shifted significantly across three decades. Reading old code requires recognizing the era's idioms.


### 1990s style — pre-C99


- K&#x26;R-style function definitions (as in the opening example).
- No `&#x3C;stdint.h>`, so types are `int`, `long`, `unsigned`. Width assumptions baked in.
- No `restrict`. Aliasing-unsafe code is everywhere; compilers of the era did not exploit aliasing for optimization, so the code "worked."
- `void *` casts on every `malloc`: `int *p = (int *)malloc(n * sizeof(int));`. The cast was needed for K&#x26;R C and for C++ compilers, but the C standard says it is unnecessary in C and is now sometimes considered code smell (it can hide a missing `&#x3C;stdlib.h>` include).
- Heavy use of `char *` for "any data" buffers.


### 2000s style — C99 era


- `&#x3C;stdint.h>` adopted: `int32_t`, `uint64_t`, `size_t` as standard.
- `restrict` available but used cautiously; many projects did not enable optimizations that depended on it.
- `inline` keyword used for hot functions.
- Declaration-mid-block: C99 allows variables to be declared anywhere, not only at block start. Adopted unevenly.
- Designated initializers: `struct Foo f = { .name = "bar", .count = 3 };`. Adopted widely.


### 2010s style — C11 era


- `&#x3C;stdatomic.h>`, `&#x3C;threads.h>` added but adoption uneven.
- `_Generic` for type-generic macros.
- `_Static_assert` for compile-time assertions.
- Anonymous structs and unions.
- Generally cleaner code; safety mindset growing.


### 2020s style — C17/C23 era


- C23 features (`_BitInt`, `&#x3C;stdckdint.h>`, `&#x3C;stdbit.h>`, attributes) starting to appear.
- `nullptr` instead of `NULL` (under C23).
- Heavy reliance on sanitizers and static analyzers in CI.
- Coexistence with Rust at FFI boundaries.


Marek's daily reality is reading code from all four eras, sometimes in the same file. The Postgres codebase has a `1996_lockless_freelist.c` file with K&#x26;R-style declarations and a `2024_atomic_counter.c` file with `_Atomic int64_t` and `memory_order_acquire`. Both compile under modern clang. Both produce correct code. Both have subtle bugs the modern era's tools can find that the original era's tools could not.


## 6.6 The Era 2 Hash Table


Recall Thread B: one hash table written in four C eras. Here is the Era 2 (Modern C99 with `restrict`) lookup function:


```
#include &#x3C;stdint.h>
#include &#x3C;stddef.h>
#include &#x3C;string.h>

struct Entry {
    uint64_t key;
    void    *value;
    uint8_t  occupied;
};

static int64_t
ht_lookup(const struct Entry *restrict entries, size_t mask,
          uint64_t key)
{
    size_t idx = (size_t)key &#x26; mask;
    while (entries[idx].occupied) {
        if (entries[idx].key == key) {
            return (int64_t)idx;
        }
        idx = (idx + 1) &#x26; mask;
    }
    return -1;
}
```


Notes:


- `const struct Entry *restrict entries`: the caller passes an array; we won't write through other pointers to it during this function's execution.
- `size_t mask` is `capacity - 1`, requiring capacity to be a power of 2 (so `&#x26; mask` is equivalent to `% capacity`).
- `idx = (idx + 1) &#x26; mask` is linear probing with the mask trick.
- The function declares its assumptions cleanly: read-only array, power-of-2 capacity, sentinel `occupied == 0` for empty slot.


With `restrict`, the compiler can hoist some address computations and vectorize the comparison loop. Without `restrict`, the compiler must assume some other pointer might be writing to `entries` during the function, which is technically possible but never happens in this design.


## 6.7 Worked Example — Pointer Decay Across Three Function-Call Boundaries


Here is a sequence of three functions, each taking the array passed by the previous. Trace how the type information evolves:


```
void inner(int *p, size_t n) {
    /* p has type int *; sizeof(p) == 8 (on 64-bit) */
    for (size_t i = 0; i &#x3C; n; i++) p[i] = 0;
}

void middle(int arr[10]) {
    /* arr has type int *; sizeof(arr) == 8, NOT 40 */
    inner(arr, 10);
}

void outer(void) {
    int data[10];
    /* data has type int[10]; sizeof(data) == 40 */
    middle(data);  /* data decays to int * at the call site */
}
```


At `outer`, `data` is genuinely an array. `sizeof(data) == 40`. At `middle`, the parameter is `int arr[10]`, which the compiler treats as `int *arr`. `sizeof(arr) == 8`. At `inner`, the parameter is explicitly `int *p`. `sizeof(p) == 8`.


The size information is lost at the first function boundary. The `[10]` in `middle`'s signature is documentation, not enforcement. A caller could pass `data` of size 5 and `middle` could not detect it.


C23 added a notation for "array parameter with at least N elements", but it is a hint to static analyzers, not enforced by the language:


```
void middle(int arr[static 10]) {
    /* hint: arr has at least 10 elements; sizeof(arr) is still 8 */
}
```


`static` in this position lets the compiler assume `arr` is non-null and has at least 10 elements, enabling certain optimizations. Static analyzers (Chapter 19) may flag callers that pass too few. The notation has been available since C99 but adoption is uneven.


## 6.X Exercises


### Concept Check


**Q1.** What is `sizeof(arr)` when `arr` is declared `int arr[10]`? What is it inside a function where `arr` is a parameter declared `int arr[10]`?


**Answer:** In the scope of the declaration `int arr[10]`, `sizeof(arr) == 10 * sizeof(int)`, which is 40 on most 64-bit systems. Inside a function with parameter `int arr[10]`, the parameter is *actually* `int *arr` (the `[10]` is ignored), so `sizeof(arr) == sizeof(int *)`, which is 8 on 64-bit systems. The size information is lost at the function-call boundary because of array-to-pointer decay.


**Q2.** Explain what `arr[i]` is equivalent to, in pointer-arithmetic terms.


**Answer:** `arr[i]` is *exactly equivalent* to `*(arr + i)`. The subscript operator `[]` is defined in the C standard as syntactic sugar for the pointer-arithmetic-plus-dereference. Consequence: `i[arr]` is also legal (`*(i + arr)`), though no one writes it that way. The equivalence is why an `int *` parameter can be used with subscripting even though the parameter is not an array — the pointer-arithmetic operations are well-defined.


**Q3.** What does `restrict` promise the compiler?


**Answer:** A pointer declared `restrict` promises that, for the lifetime of the pointer's scope, no other pointer will be used to access (read or write) the same object. The compiler may use this promise to assume that reads and writes through other pointers do not affect what is read or written through the `restrict` pointer, which enables aggressive optimizations like loop autovectorization. If the programmer lies (passes aliasing pointers), the result is undefined behavior.


**Q4.** What is "one past the end" and why is it legal?


**Answer:** "One past the end" refers to the pointer arithmetic `arr + n` where `arr` is an array of size `n`. The resulting pointer is legal to compute and compare against other pointers, but it is undefined behavior to *dereference* it (`*(arr + n)` is UB). It is legal because the iterate-until-end idiom (`for (int *p = arr; p != end; p++) ...`) depends on having a valid sentinel value that compares equal to "past the last valid element." Without this rule, the C iteration idiom would be impossible to express cleanly. The standard chose to give a special permission for one-past-the-end addresses.


### Application Problems


**Q1.** A junior teammate writes:


```
void process(int arr[]) {
    size_t n = sizeof(arr) / sizeof(arr[0]);
    for (size_t i = 0; i &#x3C; n; i++) {
        arr[i] = i * 2;
    }
}
```


The teammate is surprised that the function processes only a few elements regardless of the actual array size. Explain what is happening and fix the function.


**Answer:** Array-to-pointer decay. The parameter `int arr[]` is treated as `int *arr` inside the function. `sizeof(arr)` is the size of a pointer (8 bytes on 64-bit systems), and `sizeof(arr[0])` is 4 bytes, so the computed `n` is 2, regardless of how many elements the caller actually passed. The function then processes 2 elements and stops.


The fix is to pass the size as a separate parameter:


```
void process(int *arr, size_t n) {
    for (size_t i = 0; i &#x3C; n; i++) {
        arr[i] = i * 2;
    }
}
```


A defensive variant with a stronger contract using C23's `static` notation:


```
void process(size_t n, int arr[static 1]) {
    /* arr must have at least 1 element; static analyzers may verify */
    for (size_t i = 0; i &#x3C; n; i++) {
        arr[i] = i * 2;
    }
}
```


This is one of the most common Lie #4-adjacent surprises in C; it does not produce memory corruption directly, but it does produce silent under-processing. The author was likely from a language (Python, Java, C#) where arrays know their own size, and was extrapolating C semantics from that experience.


**Q2.** Marek inherits the following code from a 2003 patch. He needs to determine whether `restrict` is safe to add to enable vectorization.


```
void scale_and_offset(double *out, const double *in, double scale, double offset, size_t n) {
    for (size_t i = 0; i &#x3C; n; i++) {
        out[i] = in[i] * scale + offset;
    }
}
```


Under what conditions is adding `restrict` to `out` and `in` safe? When is it not? How should Marek decide?


**Answer:** Adding `restrict` to both `out` and `in` is safe *if and only if* no caller will ever pass aliasing pointers — that is, the memory regions pointed to by `out` and `in` do not overlap.


For this function specifically, the question is whether any caller might invoke `scale_and_offset(arr, arr, ...)` to do in-place scaling. If so, `restrict` is unsafe (it would invoke UB).


Marek should:


1. **Audit the callers.** Search the codebase for invocations of `scale_and_offset`. If all calls pass distinct allocations, `restrict` is safe.


2. **Document the contract.** Add a comment: "Precondition: `out` and `in` must point to non-overlapping arrays." This makes the contract visible to future maintainers.


3. **Consider adding a defensive assertion** in debug builds. Comparing pointers from independent allocations with `&#x3C;=` is itself UB (C11 6.5.8/5), so the check must go through `uintptr_t`:


```
#include &#x3C;stdint.h>
uintptr_t a = (uintptr_t)out;
uintptr_t b = (uintptr_t)in;
assert(a + n * sizeof(double) &#x3C;= b || b + n * sizeof(double) &#x3C;= a);
```


This compares numeric addresses, not provenance-bearing pointers, and so does not rely on the two arrays being part of a single allocation.


4. **For paranoid contexts** (like Postgres, where bugs can mean data corruption), provide two versions:


```
void scale_and_offset_inplace(double *arr, double scale, double offset, size_t n);
void scale_and_offset(double *restrict out, const double *restrict in, ...);
```


Callers pick the version that matches their usage.


The decision is one of risk vs. benefit. Vectorization gain in a hot loop is typically 2-4x on modern hardware; the risk of a future caller misusing the function is the cost. Marek's call is that the gain is worth the documented contract, but he files an issue to add static-analyzer rules that catch the misuse.


**Q3.** A junior writes the following pointer-fabrication code, citing "we want to scan all of process memory for a magic value":


```
void scan_memory(uint64_t magic, uintptr_t start, uintptr_t end) {
    for (uintptr_t addr = start; addr &#x3C; end; addr += sizeof(uint64_t)) {
        uint64_t *p = (uint64_t *)addr;
        if (*p == magic) {
            printf("found at %lx\n", (unsigned long)addr);
        }
    }
}
```


Explain the multiple ways this code can fail under modern compilers and operating systems, and propose either a fix or a recommendation against the approach.


**Answer:** Multiple failure modes:


1. **Pointer provenance violation.** The `(uint64_t *)addr` cast fabricates a pointer from an integer that was not derived from any specific allocation. Under strict provenance rules (the direction the C standard is moving, and what CHERI hardware enforces), this is undefined behavior.


2. **Strict aliasing.** Even if the address happens to be within some valid allocation, accessing that allocation through a `uint64_t *` is a strict-aliasing violation unless the allocation's effective type is `uint64_t` (or compatible). The compiler may optimize as if the read does not interact with writes through other pointers, producing wrong results.


3. **Memory protection.** Most addresses in the user-space address range are not mapped, or are protected against reading. The `*p` dereference will SIGSEGV on the first unmapped page. The function does not handle this; a segfault aborts the program.


4. **Alignment.** If `start` is not 8-byte-aligned, the `(uint64_t *)addr` may be misaligned; on platforms that require alignment (some ARM), the read traps.


5. **Concurrent modification.** Even if memory is mapped and aligned, other threads may be modifying it during the scan; the read may produce arbitrary values that have never been written.


The recommendation against the approach: scanning process memory like this is rarely the right answer. Legitimate use cases (debuggers, profilers, garbage collectors) all use platform-specific APIs that handle the above issues:


- On Linux, `/proc/self/maps` lists the mapped regions; a debugger or tool would read it to know what addresses are valid.
- For attaching to other processes, `ptrace` (Linux) or `task_for_pid` (macOS) provides controlled access.
- For garbage collectors, the runtime maintains its own allocation metadata so it knows what is allocated.


If the use case is truly "scan a known buffer for a value," then pass the buffer pointer and length:


```
const uint64_t *
find_magic(const uint64_t *buf, size_t n, uint64_t magic) {
    for (size_t i = 0; i &#x3C; n; i++) {
        if (buf[i] == magic) return &#x26;buf[i];
    }
    return NULL;
}
```


The junior's framing — "scan all of process memory" — is the symptom; the underlying use case probably has a less dangerous expression.


### Think Deeper


**Q1.** The array-to-pointer decay rule was a design choice early in C's history. Modern languages (Go, Rust, even C++) provide slice or span types that carry size information alongside the pointer. Discuss the trade-offs: what does C gain by having decay, and what does it lose? Would adding a `span&#x3C;T>`-equivalent to C2X3 break the language?


**Discussion:** Several lines of analysis.


*What C gains by decay.* Implementation simplicity. Functions in C have a fixed parameter ABI; the decay rule makes passing an array as cheap as passing a pointer, with no extra register or stack slot for length. The cost is paid by the caller (who must pass length separately if needed), not by the function-call machinery. Historically, this mattered on machines with few registers and small stacks.


*What C loses by decay.* Type safety. Functions cannot, in the standard language, verify they were given an array of the expected size. Buffer overflows are the price. The CVE history of C code is largely written by this loss.


*What modern languages do.* Go's slice (`[]T`) is a (pointer, length, capacity) triple. Rust's `&#x26;[T]` is a (pointer, length) pair. C++'s `std::span&#x3C;T>` is also a (pointer, length) pair. In each case, the function receives the size information automatically and can use it for bounds-checked indexing (Rust at compile time when possible, otherwise at runtime; Go and C++ similarly).


*Adding span to C2X3 — would it break the language?* The challenge is that an array-to-span conversion would need a new implicit conversion rule. The current decay rule is "array decays to T*"; a span variant would be "array decays to span if the function parameter accepts span, else to T*." This is feasible but adds language complexity.


A more pragmatic approach is to add a *library type* `c_span&#x3C;T>` (or even a struct `{T *ptr; size_t len;}`) and a macro `CSPAN(arr) = {arr, sizeof(arr)/sizeof(arr[0])}` that produces it. The arrays still decay; the macro captures the size at the source declaration. This is the approach some recent C codebases take.


*A working programmer's takeaway.* C is not going to add span. The defense is to pass length explicitly with every array, and to use macros like `ARRAY_SIZE(arr)` (defined as `sizeof(arr)/sizeof((arr)[0])`) only at the original declaration scope, never inside functions. Modern code that needs the safety should adopt the (pointer, length) struct convention as a project-wide discipline.


**Q2.** `restrict` is the C99 feature most often described as "the keyword nobody uses." Discuss why this might be, whether the keyword's underuse is justified, and what would have to change for `restrict` to be used more widely. Pull on Marek's perspective on temporal-cultural strata.


**Discussion:** Several reasonable lines of thought.


*Why `restrict` is underused.*


1. *Contract is invisible at the call site.* The caller does not see `restrict` in their code; it is only in the function's declaration. So the caller can easily violate the contract without realizing.
2. *No compiler enforcement.* Unlike `const`, `restrict` is not checked. Lying about it produces silent UB.
3. *Performance gains often unmeasured.* Many codebases adopt or reject `restrict` without measuring the actual vectorization benefit, so it gets the reputation of "unclear win."
4. *Cultural drift.* `restrict` arrived in C99 (1999). Some projects have stylistic rules from before then that did not adopt it.


*Is the underuse justified?* Partly yes, partly no.


*Yes-justified.* In codebases with complex aliasing patterns (linked-list traversals, graph algorithms), `restrict` is genuinely hard to use correctly. The UB-on-misuse hazard outweighs the vectorization benefit.


*No-justified.* In codebases with clear ownership semantics (parallel arrays from different allocations, copy operations between distinct buffers), `restrict` would help and is rarely added.


*What would change adoption.* A static analyzer that checks `restrict` contracts at call sites (proves the pointers do not alias) would dramatically reduce the misuse risk. A sanitizer flag (`-fsanitize=restrict`) that catches violations at runtime would also help. The infrastructure exists; uptake is not yet uniform.


*Marek's perspective.* Marek says the temporal-cultural strata in the Postgres codebase show `restrict` adoption clearly: code from 2003 has no `restrict`. Code from 2014 has it sporadically, mostly in number-crunching kernels. Code from 2024 has it more widely, in places where vectorization matters and aliasing analysis is clean. The shift over decades is gradual, not all-at-once.


*A working programmer's takeaway.* Use `restrict` where you can verify the contract (manually or with tools) and where the function is on a hot path. Do not use it as a default; the contract burden is real. The keyword is a real tool for performance, not the magic that some descriptions suggest.


## Chapter Summary


This chapter built the pointer-and-array model for modern C. The key facts:


- Arrays decay to pointers in most expression contexts. The decay is implicit and pervasive.
- Pointer arithmetic is scaled by the pointed-to type's size. `arr[i]` is `*(arr + i)`.
- "One past the end" is the legal sentinel for iteration; dereferencing it is not.
- Pointer provenance tracks which allocation a pointer belongs to. Fabricating pointers from arbitrary integers is UB on flat-address-space systems and is enforced on CHERI hardware.
- `restrict` is a contract: the programmer promises no aliasing; the compiler uses the promise to optimize. Lying is UB.


The chapter brought Marek's voice: pointer style has stratified across thirty years of C history. K&#x26;R-era declarations, C99-era `restrict` and fixed-width types, C11-era `_Static_assert` and `_Generic`, C23-era `_BitInt` and `nullptr`. Reading code from the wrong era's perspective produces confusion; recognizing the era's idioms is part of the working-programmer skill set.


Thread B's Era 2 hash table appeared as a worked example, with `restrict` on the lookup function enabling vectorization in a hot path.


Chapter 7 is next: strings, NUL termination, the `strncpy` no-NUL trap (Lie #2), and Sigrid's MISRA-style discipline of strings without dynamic allocation. Chapter 8 then develops the memory model — Lie #1 (strict aliasing) in depth — to complete Part II.


The pointer model built here feeds every later chapter. Chapter 10's `malloc` returns `void *` that you immediately interpret as a typed pointer; the conversion rules of this chapter are how that interpretation works. Chapter 16's atomic pointer operations have their own subtleties built on top of pointer semantics. Chapter 21's CPython reading is a pointer chase through `PyObject *` structures. The pointer is the central abstraction of C; this chapter is one of the bedrock chapters.


---


*Next chapter: Strings and the strcpy / strncpy / strlcpy / snprintf Trap.*

© Socratopia — socratopia.app← PreviousFloating Point and What C Does with IEEE 754Next →Strings and the strcpy / strncpy / strlcpy / snprintf Trap•*The Era 2 hash table uses restrict so the hot lookup vectorizes — but it's a contract, and lying is UB. Next chapter walks straight into strncpy and the string trap, the home turf of Lie #2.

Download FreeSocratopia · No reading required · No language barrierIn this chapter[01An Array Is Not a Pointer (Until It Decays)](#s1)[02Pointer Arithmetic](#s2)[03Pointer Provenance](#s3)[04The restrict Keyword](#s4)[05Three Decades of Pointer Style](#s5)[06The Era 2 Hash Table](#s6)[07Worked Example — Pointer Decay Across Three Function-Call Boundaries](#s7)[086.X Exercises](#s8)[09Chapter Summary](#s9)*Theo Langley

Chat about this chapter →