# Chapter 8: The Memory Model — Lifetime, Ownership, restrict, Aliasing, Type-Based Aliasing Rules


Marek opens a debug session. A Postgres customer reports occasional wrong query results from a function that has been in the codebase since 2008 and has never been changed. The function processes a row buffer and produces aggregate statistics. The bug surfaces only under clang 17's `-O3` build, never under the team's older GCC 9 build. Marek suspects strict aliasing.


He finds this pattern:


```
void update_stats(struct Stats *s, void *row_buffer) {
    uint32_t *header = row_buffer;
    float *value_ptr = (float *)(header + 1);
    *header = *header + 1;            /* increment row count */
    s->total += *value_ptr;            /* accumulate value */
}
```


The author in 2008 reasoned: the row buffer is a `uint32_t` row count followed by a `float` value. Cast the pointers to the right types and use them.


The bug is Lie #1: strict aliasing violation. The buffer's effective type is determined by how memory was allocated; even on `void *` from `malloc`, the first write through a typed pointer establishes the effective type. The compiler may assume `*header` (a `uint32_t` write) does not affect `*value_ptr` (a `float` read), because the types are incompatible under strict aliasing. Under `-O3`, clang reorders the operations: it caches `*value_ptr` in a register before the `*header` increment, even though the addresses are adjacent. The cached value is from a previous, possibly stale read.


This chapter is about the C memory model: object lifetimes, ownership conventions, strict aliasing, and the `memcpy`-as-the-only-safe-pun pattern. Marek's voice carries it; thirty years of pointer style in long-lived production code is the context. Lie #1 is this chapter's home.


## 8.1 Storage Duration and Lifetime


C has four storage durations:


1. **Static**: the object lives for the entire program execution. File-scope variables, function-scope `static` variables, string literals.
2. **Automatic**: the object lives for the enclosing block's execution. Function parameters, local variables without `static`.
3. **Allocated**: the object lives from `malloc` (or `calloc`, `aligned_alloc`) until `free`. The programmer controls the lifetime.
4. **Thread**: C11 added this; the object lives for the thread's lifetime. Declared with `_Thread_local` (or C++'s `thread_local`).


An object's *lifetime* is the time during which it exists. An object's *scope* is the part of the program where its name is visible. The two are different:


```
int *make_int(int value) {
    int local = value;
    return &#x26;local;       /* UB: local's lifetime ends here, but the pointer escapes */
}
```


`local` has automatic storage duration; its lifetime ends when `make_int` returns. The caller dereferences the returned pointer, which is past the lifetime of `local`. This is *use-after-end-of-lifetime*, a flavor of UB.


The correct pattern for "function returns a pointer to a value":


```
int *make_int(int value) {
    int *p = malloc(sizeof *p);
    if (p == NULL) return NULL;
    *p = value;
    return p;            /* p has allocated storage duration; lives until free() */
}
```


The caller is responsible for `free(p)` later. Ownership has transferred.


### Common Misconception: "If a local variable goes out of scope, it is freed immediately"


The C standard says the lifetime *ends* when the scope ends, but does not say what happens to the storage. In practice, the storage (typically a stack slot) is reused for subsequent locals. Reading through a pointer to a dead local *may* return the original value (the stack hasn't been overwritten yet), or *may* return garbage, or *may* trigger an ASan use-after-scope detection. The "may return the original value" case is the most insidious: tests pass, production breaks.


## 8.2 Ownership by Convention


C has no built-in ownership system. The language does not enforce who is responsible for freeing memory, closing files, releasing locks. The discipline is by convention.


Common ownership conventions:


- **Caller owns**, function takes a buffer, writes into it, does not free it. The caller is responsible.
- **Callee transfers ownership**, function returns a `malloc`'d pointer; caller must `free` it.
- **Callee retains ownership**, function returns a pointer into its own static storage; caller must not modify or free it. (`strerror`, `localtime` work this way.)
- **Shared ownership with reference counting** — multiple owners, last one to release frees. (`PyObject` in CPython works this way.)


These conventions are *documented*, not enforced. A function's documentation should clearly state:


- Who owns the inputs?
- Who owns the outputs?
- When does the function call its inputs (if it stores them for later)?


Marek's discipline at Polestar PaaS is to document ownership in every function comment:


```
/* update_row_stats: aggregates row data into stats buffer.
 *
 * Ownership:
 *   - s: caller owns; s must outlive this call.
 *   - row_buffer: caller owns; not retained after return.
 *
 * Preconditions:
 *   - row_buffer points to at least sizeof(struct Row) bytes.
 *   - s != NULL.
 *
 * Postconditions:
 *   - s->total and s->count are updated; other fields unchanged.
 */
void update_row_stats(struct Stats *s, const void *row_buffer);
```


The documentation is the contract. Code reviewers verify it. Static analyzers (Chapter 19) can check parts of it. The discipline avoids most ownership bugs because every transfer is explicit.


Rust, by contrast, encodes ownership in the type system: `&#x26;T` (borrowed read-only), `&#x26;mut T` (borrowed mutable, unique), `T` (owned). The compiler checks every transfer. Chapter 26 picks up this comparison.


## 8.3 Strict Aliasing — The Rule


C's *strict aliasing rule* is the rule that broke Marek's customer's query. Stated carefully:


### Definition: Strict Aliasing


An object in memory has an *effective type*. You may access (read or write) the object only through:


1. A pointer or lvalue of the effective type (or compatible types — same type with different qualifiers, signed/unsigned variants of the same integer width).
2. A pointer or lvalue of an aggregate or union type that contains the effective type as a member.
3. A `char *`, `signed char *`, `unsigned char *`, or `unsigned char[]` (the "char-pointer aliasing exception"): you may access *any* object through a character pointer.


Any other access through a pointer of incompatible type is *undefined behavior*.


In plain language: if you wrote a `uint32_t` to a memory location, you may read it back as a `uint32_t`, or as `char`s/`unsigned char`s. You may *not* read it as a `float`, even though `uint32_t` and `float` are the same size on most platforms.


The compiler uses strict aliasing for *type-based alias analysis* (TBAA): it assumes writes through pointers of one type do not affect reads through pointers of incompatible types. This enables aggressive optimization: keeping values in registers across writes through different-typed pointers, reordering memory operations, vectorizing loops.


### Why the rule exists


Without strict aliasing, the compiler would have to conservatively assume *any* two pointers might alias. Every write through a pointer would have to be treated as potentially affecting *every* read through any other pointer. The optimization opportunities would shrink dramatically: no autovectorization, no value caching across function calls that take pointers, no aggressive register allocation.


Strict aliasing is the contract that buys this optimization. Real-world measurements: turning on strict aliasing (`-fstrict-aliasing` in GCC and clang, the default in `-O2` and above) provides 5-15% performance improvement on typical numeric code, sometimes much more.


### The `char *` exception


`char *` (and `signed char *`, `unsigned char *`) is the universal aliasing exception. You may always access any object through a character pointer. This is what makes `memcpy` work: `memcpy` internally accesses memory as `char *`, which is always legal.


The exception exists because the standard wants `memcpy`, `memset`, `memcmp`, and similar byte-level operations to be expressible in standard C. Without the exception, copying a struct via `memcpy(&#x26;dst, &#x26;src, sizeof src)` would be UB.


The exception does *not* go the other way: you cannot use a typed pointer to access an array of `char`. If you declared `char buf[16]` and use `(uint32_t *)buf` to read four bytes as a `uint32_t`, the result is UB because the effective type of `buf` is `char` (or maybe `unsigned char`), not `uint32_t`.


## 8.4 Lie #1 — Strict Aliasing via Pointer-Cast Type-Punning


We met this in Chapters 1 and 3. Here is its canonical form:


```
float f = 1.5f;
uint32_t bits = *(uint32_t *)&#x26;f;   /* UB: float accessed via uint32_t lvalue */
```


The intent is clear: reinterpret the bit pattern of the float as a uint32_t. On every common platform with IEEE 754 binary32, the cast produces the expected bits. But the C standard says: undefined behavior. The compiler may assume writes through `float *` and reads through `uint32_t *` are independent, and optimize accordingly.


### The fix: `memcpy`


```
float f = 1.5f;
uint32_t bits;
memcpy(&#x26;bits, &#x26;f, sizeof bits);
```


`memcpy` accesses both buffers as `char *` (the universal exception), so no strict aliasing is violated. The compiler recognizes the idiom and emits the same load instruction as the cast would have. The fix is safer *and* costs nothing in performance.


Modern clang and GCC perform this optimization at `-O1` and above. The compiled code is a single MOV instruction, identical to the cast version. There is no excuse for using the cast in 2026.


### The fix: union (a partial alternative)


C99 (and standardized in C11) allows type-punning via a union:


```
union FloatBits {
    float    f;
    uint32_t bits;
};

union FloatBits u = { .f = 1.5f };
uint32_t bits = u.bits;
```


Writing to `u.f` and reading from `u.bits` was UB under C89, *technically legal* under C99 (a footnote clarification), and *clearly legal* under C11 onward. GCC and clang have always supported it, even before the standard caught up.


The union pattern is more idiomatic in some codebases. It is exactly equivalent to `memcpy` in compiled code on modern compilers. Use whichever your project prefers; both are safe.


### The fix: C23 `_BitInt` and bit-cast-like idioms


C23 adds explicit-bit-width integer types (`_BitInt(N)` from Chapter 4) but does not yet have a `bit_cast` operation. The proposed `&#x3C;stdbit.h>` does not (as of C23) include one. For now, `memcpy` and union remain the portable safe alternatives.


C++20 has `std::bit_cast&#x3C;T>(value)` as a constexpr-friendly type-pun. C may add an equivalent in C2X3 or later.


## 8.5 `restrict` Revisited


We met `restrict` in Chapter 6. Here we see its memory-model role.


The intuition for `restrict`: the programmer is telling the compiler "this pointer is the only way to access this object during its scope." The compiler may then optimize as if writes through this pointer cannot interact with reads or writes through any other pointer.


Without `restrict`, the strict aliasing rule provides a *weaker* guarantee: writes through `float *` do not affect reads through `int *` (different types). But writes through `float *` *might* affect reads through *another* `float *` (same type, might alias).


With `restrict`, the guarantee strengthens: writes through this pointer do not affect reads through *any* other pointer, regardless of type.


```
void copy(float *restrict dst, const float *restrict src, size_t n) {
    for (size_t i = 0; i &#x3C; n; i++) {
        dst[i] = src[i];
    }
}
```


The `restrict` keywords let the compiler vectorize aggressively: load multiple floats from `src`, store multiple floats to `dst`, no worry about overlap. Without `restrict`, the compiler must check for overlap at runtime or emit conservative scalar code.


### `restrict` and aliasing of incompatible types


`restrict` is for cases where strict aliasing alone is insufficient — when the pointers have the *same* type (or compatible types) but the programmer knows they don't alias. For pointers of different types, strict aliasing already provides the guarantee; `restrict` is redundant.


In Marek's customer's bug, `restrict` would not help. The bug is strict aliasing already: `uint32_t *` and `float *` are different types, and the compiler is *already* assuming they don't alias. The bug is that the programmer *cast* them through `void *` from the same allocation, expecting that to be safe. It is not safe.


## 8.6 Sequence Points and the Memory Order of Expressions


Within a single expression, C does not guarantee a particular evaluation order for operands of most operators (the exceptions are `&#x26;&#x26;`, `||`, `?:`, and the comma operator, which have defined left-to-right ordering with sequence points between operands).


```
int a = 0;
int b = (a = 1) + (a = 2);    /* UB: a is modified twice without an intervening sequence point */
```


This is the classical "sequence point violation." Modern C (C11 and later) uses the terminology of "sequenced before" relationships instead of sequence points, but the rule is the same: modifying the same object twice in one expression, without one modification being sequenced before the other, is UB.


The optimizer may evaluate operands in any order. Compilers regularly do this; the result depends on register pressure and the operator's precedence.


Common variants:


```
i = i++;                       /* UB: i modified twice */
arr[i] = i++;                  /* UB: i modified, also used as subscript */
printf("%d %d\n", i, ++i);     /* UB: order of argument evaluation unspecified */
```


Modern compilers warn about these patterns; `-Wsequence-point` (default in GCC) catches the common ones. The defense is style: do not put side effects in the operands of an operator alongside other uses of the same object.


## 8.7 Effective Type and `malloc`


When you `malloc` a block of memory, it initially has *no effective type*. The first write determines its type:


```
void *p = malloc(sizeof(int));
int *ip = p;
*ip = 42;                /* effective type of *p is now int */
float *fp = p;
float f = *fp;           /* UB: accessing an int through a float lvalue */
```


This is the rule that broke Marek's customer's query. The row buffer was a `void *` from somewhere (perhaps `malloc`); the first write through `uint32_t *` established the effective type of that memory; the read through `float *` of an adjacent location was a strict aliasing violation, because the read's effective type assumption was wrong.


The fix for genuinely heterogeneous data layouts is to use a *struct* with the layout:


```
struct Row {
    uint32_t count;
    float    value;
};

void update_stats(struct Stats *s, const struct Row *row) {
    s->count += row->count;
    s->total += row->value;
}
```


The struct has a defined layout; access through `struct Row *` reads each field through the correct type; no aliasing violation. This is the patten Marek refactored the 2008 code to use.


## 8.8 The Memory Model Beyond Single-Threaded


Everything in this chapter so far assumed a single thread of execution. The multi-threaded memory model (atomics, memory ordering, acquire/release semantics) is the topic of Chapter 16. For now, the single-threaded model is:


- Operations happen in source order, subject to the compiler's reordering rights.
- The compiler may reorder operations that the standard does not constrain.
- The compiler's reorderings respect the sequence-point rules and the observable-behavior rule.


In a multi-threaded program, reordering is constrained additionally by the memory-ordering rules of `&#x3C;stdatomic.h>` (C11). Different operations may need different ordering constraints. Chapter 16 develops this.


## 8.X Exercises


### Concept Check


**Q1.** State the strict aliasing rule in one sentence.


**Answer:** An object in memory has an effective type, and access to that object must be through a pointer or lvalue of the effective type, a compatible type, an aggregate/union type containing the effective type, or a character pointer (`char *`, `signed char *`, `unsigned char *`); any other access is undefined behavior.


**Q2.** Why is `memcpy` the safe way to reinterpret the bits of a `float` as a `uint32_t`?


**Answer:** `memcpy` accesses both source and destination through `char *` (or equivalent byte-level access), which is the universal aliasing exception. Strict aliasing does not apply, so no UB is invoked. The compiler recognizes the `memcpy` idiom for small fixed sizes and emits the same machine code as a direct cast would — usually a single load or move instruction — so the fix is safe at no performance cost.


**Q3.** What is the difference in scope and lifetime between an automatic local variable and a `static` local variable?


**Answer:**


- *Automatic local* (default for variables declared inside a function): scope is the enclosing block; lifetime is the block's execution. The storage is typically a stack slot, reused after the function returns. Returning a pointer to an automatic local is undefined behavior because the pointer outlives the object.
- *Static local* (declared `static` inside a function): scope is still the enclosing block (visible only by name within the function); lifetime is the entire program execution. The storage is in the `.bss` or `.data` section, persisting across function calls. Returning a pointer to a static local is safe (the object lives forever), though the function should document that the returned pointer's contents may change on the next call.


**Q4.** When does the effective type of memory get established?


**Answer:** Memory allocated by `malloc` (or `calloc`, `aligned_alloc`) starts with no effective type. The effective type is set by the *first store* through a typed lvalue, and subsequent accesses must be through compatible types (or `char *`). For declared variables (`int x;`), the effective type is fixed by the declaration. For string literals, the effective type is `char[]` (or `const char[]` under stricter readings). The rule is what makes a `void *` from `malloc` work: you can interpret it as any type at first use, but you must interpret it consistently thereafter.


### Application Problems


**Q1.** Marek finds the following code in the Postgres-fork codebase, written in 2007. He needs to determine whether it is safe under modern compilers, and fix it if not.


```
double convert_int_to_double(int64_t n) {
    return *(double *)&#x26;n;
}
```


What is wrong, and what is the fix?


**Answer:** Strict aliasing violation (Lie #1). The function takes an `int64_t` and reads its bit pattern through a `double` lvalue. The effective type of `n` is `int64_t`; the read through `double *` is undefined behavior. The compiler may keep `n` in an integer register and emit garbage when the function returns.


Worse: the intent is unclear. The function is named `convert_int_to_double`, but the body is a *bit reinterpretation*, not a numeric conversion. A real numeric conversion (`(double)n`) gives `1.0` for `n == 1`. The bit reinterpretation gives `5e-324` (the smallest subnormal double). These are entirely different things.


If the intent is a numeric conversion:


```
double convert_int_to_double(int64_t n) {
    return (double)n;
}
```


If the intent is genuinely bit reinterpretation (which is rare and should be flagged for a reviewer):


```
double bits_as_double(int64_t n) {
    double result;
    memcpy(&#x26;result, &#x26;n, sizeof result);
    return result;
}
```


The function names should make the difference clear. Marek would also add a comment explaining why the bit reinterpretation is needed, because it almost certainly indicates a bug or a very specialized purpose.


In Marek's actual code review: the 2007 author meant numeric conversion. The bit-reinterpret pattern got there because some compiler at the time had a slow `int64_t`-to-`double` conversion path, and a previous "optimization" replaced it with the cast. Modern compilers have fast conversion; the "optimization" is now both wrong and slower.


**Q2.** Sigrid is reviewing this code that interprets a raw network packet:


```
struct NetworkHeader {
    uint16_t version;
    uint16_t length;
    uint32_t flags;
};

void process_packet(const uint8_t *packet) {
    const struct NetworkHeader *h = (const struct NetworkHeader *)packet;
    if (h->version == 1) {
        /* ... */
    }
}
```


Identify the issues (alignment, aliasing, byte order) and propose a safer pattern.


**Answer:** Three concerns:


1. *Alignment*. The `packet` is a `const uint8_t *`. If it is not 4-byte-aligned, the cast to `struct NetworkHeader *` (which has at least 4-byte alignment due to the `uint32_t` field) may invoke UB. On x86-64, misaligned access is usually tolerated by hardware but is still UB. On ARM with certain settings, it may trap.


2. *Strict aliasing*. The buffer is `uint8_t[]` (effectively `unsigned char[]`). A common assumption is that the char-pointer aliasing exception runs both ways; it does not. The exception is one-directional: you may access any object through `char *` / `unsigned char *`, but you may *not* always access a `uint8_t` array through an arbitrary-type pointer. The latter is fine if the bytes were *written* with the correct type, but if `packet` was received from `recvfrom`, the bytes have no effective type (or have type `unsigned char`), and the cast-then-access pattern is questionable.


3. *Byte order*. The packet is presumably network byte order (big-endian). The host is presumably little-endian. Reading `h->version` directly gives the bytes in host order, which is wrong.


The safer pattern is to copy the bytes into an aligned local struct using `memcpy`, then convert byte order:


```
void process_packet(const uint8_t *packet) {
    struct NetworkHeader h;
    memcpy(&#x26;h, packet, sizeof h);
    /* Now h is aligned, no aliasing issue, but still wrong byte order */
    uint16_t version = ntohs(h.version);
    uint16_t length = ntohs(h.length);
    uint32_t flags = ntohl(h.flags);
    if (version == 1) {
        /* ... */
    }
}
```


For Sigrid's MISRA context, the pattern would be more explicit, reading each field via byte-by-byte arithmetic to avoid any alignment concerns:


```
void process_packet(const uint8_t *packet) {
    uint16_t version = ((uint16_t)packet[0] &#x3C;&#x3C; 8) | (uint16_t)packet[1];
    uint16_t length  = ((uint16_t)packet[2] &#x3C;&#x3C; 8) | (uint16_t)packet[3];
    uint32_t flags   = ((uint32_t)packet[4] &#x3C;&#x3C; 24)
                     | ((uint32_t)packet[5] &#x3C;&#x3C; 16)
                     | ((uint32_t)packet[6] &#x3C;&#x3C; 8)
                     | ((uint32_t)packet[7]);
    if (version == 1u) {
        /* ... */
    }
}
```


This is fully alignment-safe, byte-order-explicit, and auditable. The cost (a few extra arithmetic operations per field) is negligible.


**Q3.** A junior writes the following code, intending to "swap" the values of two integers via XOR:


```
void xor_swap(int *a, int *b) {
    *a ^= *b;
    *b ^= *a;
    *a ^= *b;
}
```


Identify the failure mode this code has, even though the XOR-swap algorithm is correct for distinct memory locations.


**Answer:** The XOR-swap algorithm assumes `a` and `b` point to *distinct* memory locations. If they point to the *same* location (`xor_swap(p, p)`), the function zeroes out the value:


- `*a ^= *b` is `*a ^= *a`, which sets `*a` to 0.
- `*b ^= *a` is `*b ^= 0`, which is unchanged (already 0).
- `*a ^= *b` is `*a ^= 0`, unchanged (still 0).


So passing the same pointer twice produces zero, not the original value.


The defense is to detect the aliasing and fall back:


```
void xor_swap(int *a, int *b) {
    if (a == b) return;  /* same location, no swap needed */
    *a ^= *b;
    *b ^= *a;
    *a ^= *b;
}
```


Or, more importantly: do not use XOR-swap. The conventional swap is clearer and equally fast on modern hardware:


```
void swap_int(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}
```


The aliasing concern for the conventional swap is the same (does nothing useful when `a == b`), but it is harmless rather than destructive.


This is also an illustration of why `restrict` matters: declaring `xor_swap(int *restrict a, int *restrict b)` would tell the compiler the pointers do not alias, but if the caller violates the contract, the bug is the same. `restrict` would let the compiler optimize, not protect against the bug.


### Think Deeper


**Q1.** Strict aliasing exists to enable optimizer aggressiveness. Some C codebases (notably the Linux kernel) compile with `-fno-strict-aliasing` to opt out of the rule. Discuss the trade-off: when is opting out of strict aliasing the right engineering decision? What are the costs?


**Discussion:**


*When opting out is right.* Codebases with one or more of these properties may opt out:


1. *Pre-existing code with widespread aliasing.* The Linux kernel has thirty years of code, much of which was written before strict aliasing was uniformly enforced. Refactoring all of it would be enormous; opting out is cheaper.
2. *Hardware-register access via casts.* Memory-mapped I/O often uses casts from `volatile uint8_t *` to `volatile struct DeviceRegisters *`, which is alias-unsafe under strict aliasing. Kernels and embedded code do this constantly.
3. *Custom allocators with type-erased buffers.* Code that manages its own memory and reinterprets buffers as different types (e.g., a generic ring buffer holding different message types) is hard to refactor for strict aliasing.


*The costs of opting out.*


1. *Lost optimization*. The compiler must assume any two pointers may alias. Vectorization is constrained; loop unrolling is conservative; value caching across function boundaries is reduced. The performance hit varies by code; the Linux kernel community has measured it in the low single-digit percentages on most workloads, sometimes higher in tight numeric loops.
2. *Loss of bug-finding*. Static analyzers and UBSan rely on the strict aliasing rule to find type-confusion bugs. Without it, certain class of bugs (using a `float` pattern to write where an `int` should be) become invisible to tools.
3. *Cultural divergence*. Code reviewed under `-fno-strict-aliasing` may not be safe under standard compilers. If a project later tries to compile its code as part of a larger codebase that does use strict aliasing, surprises appear.


*The Linux kernel's position.* Linus Torvalds has been vocal that the strict aliasing rule is hostile to systems code, and the kernel uses `-fno-strict-aliasing` throughout. The argument is that the rule was designed for scientific code where aliasing is rare, and systems code where aliasing is the norm pays a cost it shouldn't have to pay.


*Counterargument.* The strict aliasing rule is law in the C standard. Code that opts out is code that has chosen to deviate from the standard for pragmatic reasons, with awareness of the trade-off. Most projects should *not* opt out; they should refactor the few aliasing sites that genuinely need it (using `memcpy`, union, or struct-typed access).


*A working programmer's takeaway.* In application code, follow strict aliasing. Use `memcpy` for type-punning. Use struct-typed pointers for heterogeneous layouts. Treat `-fno-strict-aliasing` as a kernel-and-embedded escape valve, not a default. Marek's customer's bug — code that worked under GCC 9 but failed under clang 17 — is the kind of failure that strict aliasing opt-out would have prevented, but at the cost of subtler bugs invisible to tools.


**Q2.** C has no ownership system; Rust does. Argue for and against the position that "C's lack of ownership is a fundamental design flaw that can be fixed only by a language replacement." Be specific about what "fundamental" and "fixed" would mean.


**Discussion:**


*The case that it is a fundamental design flaw.* Ownership in C is *by convention*, documented in comments and reviewed by humans. The CVE record is the evidence that the conventions are violated. Specific patterns:


- *Use-after-free*: an object is freed while another pointer still references it.
- *Double-free*: two pointers both freeing the same object.
- *Leak*: an owner forgets to free.
- *Aliasing UB*: two pointers to the same memory with incompatible types.


Each of these is detectable by an ownership-tracking type system (Rust's borrow checker, or similar). C cannot detect them at compile time because it does not have the types to express ownership. The conclusion: the lack is fundamental in the sense that no amount of careful programming eliminates it; only systemic checking does.


*The case against.* C's lack of ownership is a *design choice*, not a flaw. The choice trades safety for simplicity and ABI compatibility. C functions have a flat parameter ABI; Rust functions have ownership annotations in the type signature that change how the function is called and what guarantees hold. Adopting Rust-style ownership in C would require a fundamentally different ABI, breaking thirty years of compiled libraries.


Within C's framework, the working answer is *not* "fix the language" but *fix the toolchain*: sanitizers catch use-after-free at runtime; static analyzers catch many leaks at compile time; refcount or smart-pointer libraries can encode ownership conventions in code. These do not provide Rust's level of guarantee, but they significantly narrow the window.


The "fix only by language replacement" framing also misses that Rust is *one* solution. Other approaches: Swift's automatic reference counting (with no compile-time checking but no UB), Go's garbage collection (no ownership concept at all), Ada SPARK's proof-based memory safety.


*A composite view.* C's lack of ownership is a real cost; ownership-tracking would catch a class of bugs that C tools catch incompletely. But C's design optimized for other things (portability, ABI stability, ease of implementation), and the design has proven valuable enough that the substrate is still C in 2026. The pragmatic position is: use Rust where appropriate (new code, FFI boundaries), use C where appropriate (substrate, embedded, integration with existing C), and use the modern C toolchain (sanitizers, analyzers, fuzzing) to narrow the gap. Chapter 26 develops this in depth.


## Chapter Summary


This chapter completed the language-sharp-edges part of the book. The memory model in C consists of objects with storage durations (static, automatic, allocated, thread), an ownership-by-convention discipline (documented, not enforced), and the strict aliasing rule that governs type-based access.


Lie #1 (strict aliasing via pointer-cast type-punning) is the chapter's home. The compiler may assume incompatible-type pointers do not alias and optimize accordingly. The fix is `memcpy` (universal) or `union` (since C99/C11). Both produce the same machine code as the unsafe cast on modern compilers.


`restrict` strengthens the aliasing guarantee for same-type pointers, enabling vectorization in hot loops. The contract is on the programmer; lying produces UB.


Effective type is established by the first typed store. `malloc`'d memory starts type-less; the first store sets the type. Subsequent accesses must respect that type.


Sequence-point violations (`i = i++`, etc.) remain a source of UB in expressions with multiple side effects on the same object. Modern compilers warn about the common patterns.


Ownership is by convention; documentation is the contract. Marek's discipline is to document inputs, outputs, and lifetime semantics in every function comment. The discipline does not prevent bugs but makes them findable in code review.


Part II is complete. We now have the language sharp edges mapped: integer types (Ch 4), floating point (Ch 5), pointers and arrays (Ch 6), strings (Ch 7), and the memory model (Ch 8). All four of the most-cited LLM-distinctive Lies have been encountered: #1 in this chapter, #2 in Ch 7, #3 in Ch 4, #4 in Ch 4. Lies #5 and #6 (malloc patterns) wait for Chapter 10.


Part III opens with Chapter 9: the standard library in 2026. The C23 additions get their main treatment: `&#x3C;stdckdint.h>`, `&#x3C;stdbit.h>`, `&#x3C;threads.h>`, attributes, `nullptr`, `constexpr` for objects, UTF-8 string literals. The C23 availability matrix lands here, with the honest reality that clang 17+ has good support, GCC 13's is partial, and MSVC is still catching up. Chapter 10 then picks up allocation, Chapter 11 I/O, Chapter 12 errno and error reporting. By the end of Part III, the standard library will feel like a known tool rather than an arbitrary kit.


---


*Next chapter: The Standard Library in 2026 — C23 Additions and the Availability Matrix.*

© Socratopia — socratopia.app← PreviousStrings and the strcpy / strncpy / strlcpy / snprintf TrapNext →The Standard Library in 2026 — C23 Additions and the Availability Matrix•*By the end of this chapter three of the four LLM-distinctive Lies have surfaced, and the next chapter walks into the C23 availability matrix Sigrid's team keeps in their wiki. Want to build one for your project together?

Download FreeSocratopia · No reading required · No language barrier