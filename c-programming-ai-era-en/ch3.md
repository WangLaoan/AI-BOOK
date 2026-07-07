# Chapter 3: Reading C Like a Compiler — Undefined Behavior, the As-If Rule, and the Optimizer's Power


Here is a fragment of C that ships in some real codebases:


```
int sum(int a, int b) {
    int result = a + b;
    if (result &#x3C; a) {
        // overflow happened, handle it
        return INT_MAX;
    }
    return result;
}
```


The intent is clear. The author wanted overflow detection. They observed that on two's-complement hardware, signed overflow wraps to a negative value, so `a + b` becomes less than `a` exactly when the addition overflowed. Test it on x86-64 with `-O0`. It works. Test it with `gcc -Wall`. Clean. Test it on a small input set with `-O2`. Still works.


Now run it with `clang -O2 -fsanitize=undefined` and pass it `INT_MAX, 1`. The sanitizer flags signed integer overflow at the `a + b` line. And, more importantly, without the sanitizer, with just `clang -O2`, the optimizer deletes the `if (result &#x3C; a)` check entirely. The compiled assembly looks like this:


```
sum:
    leal (%rdi,%rsi), %eax    # eax = a + b
    retq                       # return
```


No comparison. No conditional branch. The check is gone. Why? Because the compiler is allowed to assume that signed addition does not overflow. The C standard says signed overflow is *undefined behavior*. Under the as-if rule, the compiler may assume defined behavior, and reason as follows:


> If `a + b` does not overflow, then by the rules of signed arithmetic, `a + b >= a` whenever `b >= 0`, and `a + b &#x3C; a` whenever `b &#x3C; 0`. So `result &#x3C; a` is equivalent to `b &#x3C; 0`. But that is not what the author wrote: they wrote `result &#x3C; a`, which, given no overflow, is `b &#x3C; 0`. The author meant the check as overflow detection. The compiler does not know intent. The compiler reads code through the as-if rule, and the as-if rule says I may assume defined behavior.


Going further: the compiler may notice that the function's behavior is identical to `return a + b;` under the assumption of no overflow, so it deletes the conditional. The "overflow detection" the programmer wrote becomes dead code.


This is the central uncomfortable fact about modern C. The compiler is not your friend. The compiler is an aggressive optimizer that uses every rule the C standard gives it to make code faster, and undefined behavior is the largest single license the standard grants. The compiler will, given the opportunity, *exploit* UB. It will assume your program does not invoke UB, even when you intended UB as a feature. The chapter you are reading is about learning to *think like the compiler*, to read C the way an optimizer reads C, so you can predict what it will do.


If you internalize one chapter of this book, make it this one.


## 3.1 The Three Categories of Non-Standard Behavior


Before we go further, we need vocabulary. The C standard categorizes "behavior the standard does not specify" into three buckets, and confusing them is the source of much sorrow.


### Definition: Implementation-Defined Behavior


*Implementation-defined behavior* is behavior that varies between implementations (compilers, platforms), but each implementation must document its choice. The standard demands consistency: a given compiler-and-target combination must behave the same way every time.


Examples: the size of `int`, whether `char` is signed or unsigned by default, the behavior of right-shift on negative signed integers, the alignment of fundamental types.


In plain language: implementation-defined means *the platform picks a choice, and tells you what it picked, and sticks to it*. Code that depends on implementation-defined behavior is portable to other instances of the same platform, but may need adjustment when porting to a different platform.


### Definition: Unspecified Behavior


*Unspecified behavior* is behavior the standard explicitly leaves to the implementation but does not require it to document, and does not require it to be consistent.


Examples: the order in which function arguments are evaluated, the order in which the operands of most binary operators are evaluated, the value of padding bytes in a struct.


In plain language: unspecified means *the compiler may make a choice, may make a different choice tomorrow, and is not obligated to tell you*. Code that depends on unspecified behavior may work today and break next year on the same machine with the same compiler.


### Definition: Undefined Behavior


*Undefined behavior* (UB) is behavior the C standard does not constrain at all. When a program invokes undefined behavior, the standard imposes no requirements on the program's behavior, including no requirement that the program behave consistently, or that subsequent code execute correctly, or that the program crash at the point of UB rather than miles away.


Examples: signed integer overflow, dereferencing a null pointer, dereferencing a pointer past the end of an array, modifying a string literal, accessing an object outside its lifetime, reading from uninitialized memory, violating strict aliasing rules.


In plain language: undefined means *the standard gives the compiler unlimited license*. The compiler may emit code that crashes, code that returns wrong results, code that deletes the operation entirely, or code that "works" for some inputs and fails for others. The compiler may assume your program does not invoke UB, and optimize as if that assumption held.


The crucial distinction:


- **Implementation-defined** = "platform-specific but consistent and documented."
- **Unspecified** = "could be anything within a set of choices."
- **Undefined** = "no constraints at all; the compiler may do anything."


UB is the largest of the three categories in terms of optimization license, and the most dangerous. The rest of this chapter is about UB.


## 3.2 The As-If Rule


The C standard's *as-if rule* (formally, the rule on "observable behavior" in §5.1.2.3) says:


> The implementation must produce an executable whose observable behavior matches the behavior specified by the abstract machine for the same program, *under the assumption that the program does not invoke undefined behavior*.


The "as-if" name comes from this phrasing: the executable must behave *as if* it were running the abstract machine the standard describes. Observable behavior is volatile reads/writes, I/O via the standard library, and the values written into objects that are read after a sequence point. Everything else is invisible; the compiler may reorder, eliminate, fuse, split, or rewrite operations as long as the observable behavior matches.


### Definition: Observable Behavior


*Observable behavior* of a C program consists of:


1. Reads and writes to objects declared `volatile`.
2. Data written to files (via library functions).
3. The prompting output for interactive devices, before any read of input from those devices.


In plain language: the program's behavior is observable through I/O and volatile. Internal computations are not observable; the compiler may rearrange them freely.


### The optimizer's license


Combine the as-if rule with the UB rule: the compiler may produce any executable whose I/O behavior matches the abstract machine *for inputs that do not invoke UB*. For inputs that do invoke UB, the compiler owes you nothing.


This is enormous license. Consider:


```
int divide(int a, int b) {
    int result = a / b;       // UB if b == 0
    if (b == 0) return -1;    // ... but the programmer "handles" b == 0 here
    return result;
}
```


The compiler is allowed to reason: "If `b == 0`, the `a / b` on the first line is UB. So either `b != 0` (and the `if` is false, and we should remove it as dead), or the program invokes UB (and we owe nothing)." Under either branch, the `if` check is dead. The compiler deletes it. The function becomes:


```
int divide(int a, int b) {
    return a / b;
}
```


And the programmer's defensive check is gone, with no warning. *The check must come before the operation*, not after. This pattern surfaces in real CVE histories.


### Time-traveling UB


The as-if rule allows the compiler to optimize across "time", to use a future invocation of UB to reason about past code:


```
int *p = NULL;
*p = 0;                   // UB: null pointer dereference
if (p == NULL) abort();   // this check is dead: the previous line is UB unless p != NULL
```


That much is straightforward. Here is the time-traveling version:


```
int *p = ...;             // pointer with some value
if (p == NULL) {
    handle_null_case();
}
*p = 42;                  // UB if p was NULL, since handle_null_case() didn't abort
```


If `handle_null_case()` does not unconditionally return (i.e., the compiler cannot prove it never returns), the compiler observes that `*p = 42` invokes UB when `p == NULL`. Therefore, and this is the unsettling part, *the compiler may delete the `if (p == NULL)` check itself*. Reasoning: "If `p == NULL`, then `*p = 42` is UB, and I owe nothing. If `p != NULL`, the check is false. Either way, I can skip the check."


This is the famous "UB exploits the past" behavior, and it shocks programmers who first encounter it. The compiler's logic is: the function must be UB-free for any input, so the input where `p == NULL` must somehow be impossible, so the check is dead. The programmer's intent, *guard against NULL*, is invisible to the compiler.


The fix is to make `handle_null_case()` unconditionally not return (mark it `_Noreturn` or arrange it to call `abort()` or `exit()`), or to restructure the code:


```
if (p == NULL) {
    handle_null_case();
    return;             // unconditional return, makes the *p line unreachable on NULL
}
*p = 42;
```


Now the compiler can see that `*p = 42` only executes when `p != NULL`, so no UB is invoked, and the check stays.


## 3.3 The Six Lies in the As-If Frame


We can now state precisely why three of the Six C Lies from Chapter 1 are dangerous in modern C.


### Thread C: Lie #1 Strict Aliasing via Pointer-Cast Type-Punning


The C standard says (informally): you may access an object through an lvalue of its declared type, or `char *`, or a few other narrow exceptions. You may *not* access an object of type `T` through an lvalue of an unrelated type `U`. Doing so is undefined behavior.


```
float f = 1.0f;
uint32_t i = *(uint32_t *)&#x26;f;   // UB: reading a float through a uint32_t lvalue
```


The optimizer uses strict aliasing aggressively. It assumes that writes through `float *` do not affect reads through `uint32_t *`, and vice versa. So:


```
void scale(float *fptr, uint32_t *iptr, size_t n) {
    for (size_t k = 0; k &#x3C; n; k++) {
        *iptr = 0;            // write to integer
        *fptr = *fptr * 2.0f; // multiply float
        *iptr = *iptr + 1;    // increment integer: does the float multiply affect it?
    }
}
```


The compiler may assume `fptr` and `iptr` do not alias. It may move `*iptr = 0` and `*iptr = *iptr + 1` together. It may hoist them out of the loop. If the caller passed *the same address* through both pointers, the behavior is undefined and may be wildly wrong.


The fix is `memcpy`:


```
float f = 1.0f;
uint32_t i;
memcpy(&#x26;i, &#x26;f, sizeof i);   // legal, no UB, compiler turns into the same instruction
```


`memcpy` does byte-level copying and does not invoke strict aliasing on the source or destination types. Modern compilers recognize the idiom and emit the same machine code as the (illegal) cast. It is one of those rare cases where the safer pattern is also the faster pattern, because the compiler can be more aggressive about register allocation when no aliasing is involved.


Chapter 8 develops aliasing in depth, with Marek's voice. For now, internalize: *cast-and-deref between incompatible types is UB; `memcpy` is the safe alternative.*


### Lie #3: Signed Overflow Assumed to Wrap


We saw the opening example. The compiler may assume `a + b` does not overflow when `a` and `b` are signed. The "check overflow by looking at the result" pattern is dead code from the compiler's view.


The 2026 fix is `&#x3C;stdckdint.h>`:


```
#include &#x3C;stdckdint.h>

int sum(int a, int b) {
    int result;
    if (ckd_add(&#x26;result, a, b)) {
        // overflow happened
        return INT_MAX;
    }
    return result;
}
```


`ckd_add` performs the addition and returns `true` if overflow occurred. It does this *without* invoking UB internally (the implementation uses unsigned arithmetic or compiler builtins). The result is portable, sanitizer-clean, optimizer-friendly code.


Before `&#x3C;stdckdint.h>` (C23), portable overflow detection required either casting to unsigned (legal for unsigned overflow detection) or using the compiler-specific `__builtin_add_overflow`. In 2026, prefer the standard header.


### Lie #2: `strncpy` no-NUL Trap


`strncpy(dest, src, n)` copies at most `n` characters from `src` to `dest`. If `src` is shorter than `n`, the remainder of `dest` is padded with NULs (this is the historical purpose: filling fixed-width records in old Unix). If `src` is *exactly `n` bytes* or longer, `dest` is *not* NUL-terminated.


```
char dest[10];
strncpy(dest, "hello world", 10);  // dest contains "hello worl"; no NUL terminator
size_t len = strlen(dest);          // UB: strlen runs off the end
```


The LLM produces `strncpy` because the corpus contains it. The pattern looks safer than `strcpy` because of the `n` parameter. It is not. `strncpy` was never designed for safety in the modern sense; it was designed for fixed-width record padding.


The right tools in 2026:


- `snprintf(dest, sizeof dest, "%s", src)`, always NUL-terminates, even on truncation.
- `strlcpy(dest, src, sizeof dest)`, BSD origin, now in POSIX-2024, always NUL-terminates, returns the length of `src` so you can detect truncation.


Chapter 7 develops strings in depth, with Sigrid's voice on MISRA-compliant patterns.


The pattern to internalize: *reach for `snprintf` or `strlcpy` by reflex; reach for `strncpy` only with conscious justification.*


### Other Lies, Same Reasoning


Lies #4, #5, #6 (integer narrowing, malloc NULL discipline, realloc leak) are each a specific UB or contract violation. Each one becomes catastrophic under modern optimization. We will see them in their natural chapters.


The unifying observation: every Lie is a place where the LLM produces a pattern that *the compiler may optimize against*, because the pattern invokes UB or violates a contract. The compiler does not know the programmer's intent. The compiler reads the code through the as-if rule.


## 3.4 Sanitizers as the Compiler's Other Voice


If the compiler can exploit UB to delete your safety checks, how do you *find* the UB before it kills you?


The answer is sanitizers. AddressSanitizer (ASan), UndefinedBehaviorSanitizer (UBSan), MemorySanitizer (MSan), and ThreadSanitizer (TSan) are instrumented build modes that catch UB at runtime. They turn the silent corruption of "UB at -O2" into the loud failure of "sanitizer reports UB at line N."


For the `sum` example from §3.0:


```
$ clang -std=c23 -O2 -fsanitize=undefined sum.c -o sum
$ ./sum
sum.c:2:18: runtime error: signed integer overflow:
2147483647 + 1 cannot be represented in type 'int'
```


UBSan caught the overflow. The programmer now has a clear signal: there is UB here, fix it. The fix is `&#x3C;stdckdint.h>`. The compiler is no longer your adversary; the sanitizer is your ally.


This is the cultural shift we have been building toward. *Every line of C you ship in 2026 was compiled with `-fsanitize=address,undefined` at some point and ran cleanly under sanitizers in CI.* The compiler will exploit UB if you let it. The sanitizers tell you where the UB is, so you can fix it.


Chapter 18 develops the sanitizer toolchain in depth. For now, internalize: *sanitizers are the second voice of the compiler, the voice that tells you what the optimizer is allowed to assume, and where you are violating those assumptions.*


### Sanitizer Check


A 50-line program that exhibits each of the UB patterns from this chapter, compiled with `-fsanitize=undefined`, will produce sanitizer reports at each pattern. The exact output varies by compiler version; here is a representative sample for the `sum(INT_MAX, 1)` case from §3.0:


```
sum.c:2:18: runtime error: signed integer overflow: 2147483647 + 1 cannot be represented in type 'int'
SUMMARY: UndefinedBehaviorSanitizer: undefined-behavior sum.c:2:18 in
```


For the strict-aliasing case from §3.3 (`*(uint32_t *)&#x26;f`), UBSan's `-fsanitize=alignment` or `-fsanitize=object-size` may catch related issues. Strict aliasing per se is harder to instrument and is more reliably caught by static analysis (Chapter 19) than by sanitizers.


For the time-traveling UB case from §3.2, UBSan catches the null dereference at the point of `*p = 42`, before the optimizer's reasoning gets to delete the check:


```
sum.c:10:5: runtime error: store to null pointer of type 'int'
```


## 3.5 The Categories of UB You Should Memorize


Not every UB is created equal. Here are the categories that account for the vast majority of UB in real code, in rough order of frequency:


1. **Signed integer overflow.** `a + b`, `a - b`, `a * b`, `-a` where `a == INT_MIN`, `a / b` where `b == 0`, `a % b` where `b == 0` or `a == INT_MIN &#x26;&#x26; b == -1`.
2. **Out-of-bounds array access.** Reading or writing past the end of an array, including the off-by-one at the end of a loop. ASan catches the dynamic cases; static analyzers catch many of the static ones.
3. **Use-after-free.** Accessing memory through a pointer that was freed. ASan catches this with a shadow-memory model.
4. **Use-of-uninitialized-memory.** Reading from a variable before writing to it. MSan catches this.
5. **Null pointer dereference.** Reading or writing through a NULL pointer. UBSan catches this with `-fsanitize=null`.
6. **Strict aliasing violation.** Accessing an object through a pointer of incompatible type. Hard to catch dynamically; static analysis (Chapter 19) is the right tool.
7. **Misaligned access.** Reading or writing a multi-byte object through a misaligned pointer. UBSan catches with `-fsanitize=alignment`.
8. **Shift out of range.** `x &#x3C;&#x3C; k` or `x >> k` where `k &#x3C; 0` or `k >= bit-width-of-x`, or `x &#x3C;&#x3C; k` where `x` is signed-negative.
9. **Modifying a string literal.** `char *s = "hello"; s[0] = 'H';`, UB. Use `char s[] = "hello";` if you want a modifiable copy.
10. **Sequence point violations.** Modifying the same object twice between sequence points (`i = i++`), or modifying and reading without an intervening sequence point.


A defensive C programmer keeps this list close. Every code review is partially "scan for these patterns."


## 3.6 A Compiler-Explorer Transcript


Here is the canonical demonstration that this chapter has been building toward. Place this function in [Compiler Explorer](https://godbolt.org) with clang 17 or later and `-O2`:


```
#include &#x3C;limits.h>

int saturating_add(int a, int b) {
    int result = a + b;
    if (((a ^ result) &#x26; (b ^ result)) &#x3C; 0) {
        return (a &#x3C; 0) ? INT_MIN : INT_MAX;
    }
    return result;
}
```


This is a clever idiom, the bitwise expression `((a ^ result) &#x26; (b ^ result)) &#x3C; 0` is true exactly when both `a` and `b` have the same sign and `result` has the opposite sign, which is exactly the overflow condition for signed addition under two's-complement wraparound.


The clever part: the idiom is wrong under modern C. Because signed overflow is UB, the compiler is allowed to assume `a + b` did not overflow. Under that assumption, the bitwise overflow-detection expression is always false. The compiler deletes the entire `if` block:


```
saturating_add:
    leal (%rdi,%rsi), %eax
    retq
```


Just like `sum`. The check is gone. The function now overflows silently for `INT_MAX + 1` and returns the wrapped value.


The fix:


```
#include &#x3C;stdckdint.h>
#include &#x3C;limits.h>

int saturating_add(int a, int b) {
    int result;
    if (ckd_add(&#x26;result, a, b)) {
        return (a &#x3C; 0) ? INT_MIN : INT_MAX;
    }
    return result;
}
```


The fix uses `ckd_add` from C23's `&#x3C;stdckdint.h>`, which performs the addition in a way that the compiler must respect. The optimizer cannot delete the check because the check is part of the contract of `ckd_add`.


For older compilers without C23 support, the portable substitute is:


```
#include &#x3C;limits.h>
#include &#x3C;stdbool.h>

bool would_overflow_add(int a, int b) {
    if (a >= 0 &#x26;&#x26; b > INT_MAX - a) return true;
    if (a &#x3C; 0 &#x26;&#x26; b &#x3C; INT_MIN - a) return true;
    return false;
}

int saturating_add_portable(int a, int b) {
    if (would_overflow_add(a, b)) {
        return (a &#x3C; 0) ? INT_MIN : INT_MAX;
    }
    return a + b;
}
```


This version detects overflow *before* performing it. The comparisons `b > INT_MAX - a` and `b &#x3C; INT_MIN - a` are themselves UB-free (the subtractions cannot overflow given `a >= 0` or `a &#x3C; 0` respectively). The pattern is portable to any standards-compliant compiler.


The lesson: *write checks that do not depend on observing the result of an operation the compiler may not perform*. Predict UB before invoking it.


### Common Misconception: "If my code worked at -O0, the optimizer is wrong to break it at -O2"


This is the most common reaction to first encountering an optimizer-revealed UB. The reaction is wrong.


The compiler is *not* wrong to break code that invokes UB. The C standard gives the compiler unlimited license over UB. The compiler's behavior at `-O0` (which often preserves naive code semantics) is a courtesy, not a guarantee. When the same code "breaks" at `-O2`, the optimizer is doing exactly what the standard allows.


The right reaction is: *my code invoked UB, and the sanitizer or the optimizer surfaced it. I will fix the UB.* Not: *the compiler is broken*.


## 3.7 Reading C Like a Compiler: A Mental Exercise


Read this function and predict what `clang -O2` will do:


```
int *find_or_create(struct Cache *c, int key) {
    int *p = lookup(c, key);
    if (p != NULL) {
        return p;
    }
    p = malloc(sizeof *p);
    *p = compute_value(key);
    insert(c, key, p);
    return p;
}
```


Reading like a compiler:


1. `int *p = lookup(c, key);`, `p` is now some pointer, either NULL or non-NULL.
2. `if (p != NULL) return p;`, if non-NULL, return early. After this line, `p == NULL`.
3. `p = malloc(sizeof *p);`, `p` is now the return value of `malloc`, either NULL or non-NULL.
4. `*p = compute_value(key);`, this is *only defined* if `p != NULL`. If `malloc` returned NULL, this is UB.
5. The compiler reasons: "Step 4 is UB if `malloc` returned NULL. Therefore, either `malloc` did not return NULL, or the program has UB. Under the as-if rule, I may assume no UB. Therefore, I may assume `malloc` did not return NULL."
6. Now look further: any check after step 4 that asks "was malloc's return NULL?" is dead code.


The bug: the programmer forgot to check `malloc`'s return value. The compiler did not warn (no warning is enabled for this by default). The compiler may delete a later NULL check that the programmer adds defensively. Lie #5 in action.


The fix:


```
int *find_or_create(struct Cache *c, int key) {
    int *p = lookup(c, key);
    if (p != NULL) {
        return p;
    }
    p = malloc(sizeof *p);
    if (p == NULL) {
        return NULL;        // propagate allocation failure
    }
    *p = compute_value(key);
    insert(c, key, p);
    return p;
}
```


Now the dereference happens only on the non-NULL branch. No UB, no deleted check.


This kind of reading, predicting what the compiler will assume and where the UB lives, is the core skill of writing modern C. The skill is taught by repetition; each chapter of this book exercises it.


## 3.X Exercises


### Concept Check


**Q1.** State the difference between *implementation-defined behavior*, *unspecified behavior*, and *undefined behavior* in one sentence each.


Hint
The chapter defines each in §3.1. The key axis is *what is the compiler allowed to do*.


**Answer:**


- *Implementation-defined behavior*: behavior that varies between platforms but each platform must document its choice and be consistent (example: size of `int`).
- *Unspecified behavior*: behavior the standard does not require to be consistent or documented, but constrains within a set of choices (example: order of evaluation of function arguments).
- *Undefined behavior*: behavior the standard does not constrain at all; the compiler may emit any code, including code that crashes, returns wrong results, or deletes safety checks (example: signed integer overflow).


**Q2.** The "as-if rule" lets the compiler do what?


**Answer:** The as-if rule lets the compiler produce any executable whose *observable behavior* (volatile reads/writes and I/O via the standard library) matches what the C abstract machine would produce for the same program, *under the assumption that the program does not invoke undefined behavior*. The compiler may reorder, eliminate, fuse, split, or rewrite operations freely, as long as observable behavior is preserved. Crucially, the compiler may assume UB does not occur and optimize accordingly, which means it may delete code that would only matter in the presence of UB.


**Q3.** Why does the compiler delete the `if (result &#x3C; a)` check in this code?


```
int sum(int a, int b) {
    int result = a + b;
    if (result &#x3C; a) {
        return INT_MAX;
    }
    return result;
}
```


**Answer:** Signed integer addition that overflows is undefined behavior in C. Under the as-if rule the compiler is allowed to assume the program does not invoke UB, so it assumes `a + b` did not overflow. Under that assumption, ordinary signed arithmetic gives `result &#x3C; a ⇔ b &#x3C; 0`. The compiler then has two equivalent ways to rewrite the function:


1. *Replace the check with `b &#x3C; 0`*, producing `return b &#x3C; 0 ? INT_MAX : a + b;`. This is what the optimizer "knows" the original code means under the no-UB assumption, but it is plainly *not* a saturating add — it returns `INT_MAX` whenever `b` is negative, not when the addition overflows.


2. *Delete the check entirely* and emit `return a + b;`. The original code's only observable difference from this was the `result &#x3C; a` branch, which under the no-UB assumption is just "did `b` happen to be negative?" — a fact the compiler can re-derive from `b` directly, with no need for the check.


Modern clang at `-O2` chooses path (2): the entire `if` is gone and the body compiles to `leal (%rdi,%rsi), %eax; ret`. On `sum(INT_MAX, 1)`, the function returns `INT_MIN` (the wrapped value) — which is exactly the case the programmer's check was meant to catch. The defensive code did not survive the optimizer because the optimizer is contractually allowed to assume the bug case never occurs. The fix is to use `&#x3C;stdckdint.h>`'s `ckd_add`, which exposes the overflow as a value the optimizer cannot assume away.


**Q4.** What is the safe way to reinterpret the bits of a `float` as a `uint32_t`?


**Answer:** Use `memcpy`:


```
float f = 1.0f;
uint32_t i;
memcpy(&#x26;i, &#x26;f, sizeof i);
```


This is well-defined: `memcpy` copies bytes between the two objects without invoking strict aliasing. Modern compilers recognize the pattern and emit the same machine code as a direct cast would, with no UB risk. The unsafe pattern is `uint32_t i = *(uint32_t *)&#x26;f;`, which is a strict-aliasing violation and may produce wrong results under `-O2`.


### Application Problems


**Q1.** The following function attempts to detect whether a 32-bit signed integer multiplication will overflow. Find the bug, explain why it occurs, and propose a fix using a 2026-appropriate idiom.


```
int safe_multiply(int a, int b, int *result) {
    long long product = (long long)a * b;
    *result = (int)product;
    if ((long long)*result != product) {
        return -1;   // overflow
    }
    return 0;
}
```


Hint
Look at the cast `(int)product`. What does the C standard say about converting an out-of-range value to a signed integer type?


**Answer:** The bug is that the conversion `(int)product` where `product` is out of range for `int` is *implementation-defined* behavior in C99 and earlier, and *implementation-defined or implementation-defined-signal* in C11/C23. On most platforms it wraps to the low 32 bits, which makes the check `(long long)*result != product` work as intended on those platforms, but the standard does not require this.


A subtler issue: even if the wraparound assumption holds, the conversion *might* trap on some platforms (the standard allows the implementation to raise a signal). On a platform that traps, the function would abort before reaching the check.


The 2026 fix using `&#x3C;stdckdint.h>`:


```
#include &#x3C;stdckdint.h>

int safe_multiply(int a, int b, int *result) {
    if (ckd_mul(result, a, b)) {
        return -1;   // overflow occurred
    }
    return 0;
}
```


`ckd_mul` detects overflow without performing implementation-defined conversion. The function is now portable, sanitizer-clean, and unambiguously correct.


For pre-C23 compilers, the GCC/clang builtin `__builtin_mul_overflow` provides the same semantics:


```
int safe_multiply(int a, int b, int *result) {
    if (__builtin_mul_overflow(a, b, result)) {
        return -1;
    }
    return 0;
}
```


**Q2.** Marek inherits this function from a 2003-era Postgres patch. He needs to understand whether it works correctly under `clang -O2 -fsanitize=undefined` today.


```
int compare_pointers(int *a, int *b) {
    /* Return -1, 0, 1 according to address order */
    if (a &#x3C; b) return -1;
    if (a > b) return 1;
    return 0;
}
```


Identify any UB that this function might exhibit, propose a fix, and explain why the original 2003 code "worked" for two decades.


**Answer:** The C standard defines pointer comparison (`&#x3C;`, `>`, `&#x3C;=`, `>=`) *only* between pointers into the same object (or one past the end of the same object). Comparing two pointers from different allocations using `&#x3C;` or `>` is undefined behavior. In contrast, equality comparison (`==`, `!=`) is always defined.


The function may be called with `a` and `b` from different allocations. In that case, `a &#x3C; b` is UB.


Why it "worked" for two decades: on flat-addressed architectures (x86, x86-64, ARM, RISC-V, essentially everything in production use), pointers are simply integer addresses, and the relational comparison maps to an integer comparison that produces a consistent total ordering across all of memory. The 2003 compilers honored this implementation detail. Modern compilers may also honor it in practice, but the standard does not require it, and UBSan with `-fsanitize=pointer-compare` will flag the function when called across allocations.


The fix is to cast both pointers to `uintptr_t`, which is defined to be an integer type wide enough to hold a pointer value, and to compare those:


```
#include &#x3C;stdint.h>

int compare_pointers(int *a, int *b) {
    uintptr_t ua = (uintptr_t)a;
    uintptr_t ub = (uintptr_t)b;
    if (ua &#x3C; ub) return -1;
    if (ua > ub) return 1;
    return 0;
}
```


The cast to `uintptr_t` is well-defined for any valid pointer (the round trip back to the original type recovers the original pointer). Integer comparison is always well-defined. This pattern is the canonical way to compare arbitrary pointers for ordering in modern C.


A subtler observation Marek should record: the *purpose* of a function that compares arbitrary pointers is usually to use them as keys in an ordered data structure (a sorted array, a tree). The standard's restriction on pointer comparison exists because some historical architectures (segmented memory, capability machines) did not provide a total ordering on pointers across allocations. The `uintptr_t` cast bypasses this concern by working with the bare address bits. It is the right tool here.


**Q3.** Tomás asks an LLM: "Write a fast function that checks whether a sorted array of `int` contains a given value, returning 1 if found and 0 if not." The LLM produces:


```
int contains(const int *arr, int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo &#x3C;= hi) {
        int mid = (lo + hi) / 2;
        if (arr[mid] == target) return 1;
        if (arr[mid] &#x3C; target) lo = mid + 1;
        else hi = mid - 1;
    }
    return 0;
}
```


Identify the UB and propose a fix using a 2026-appropriate idiom. Reference the relevant Lie.


**Answer:** Two issues, one definite UB and one latent.


*Definite UB*: `int mid = (lo + hi) / 2`. When `lo` and `hi` are both close to `INT_MAX`, their sum overflows signed `int`, which is UB. This is **Lie #3 (signed overflow assumed to wrap)** in classic binary-search form. Joshua Bloch's 2006 post *"Extra, Extra - Read All About It: Nearly All Binary Searches and Mergesorts are Broken"* documented exactly this idiom living in Java's `Arrays.binarySearch` for nine years. On many platforms with `-O0`, the overflow wraps to a negative value, `mid` becomes a small or negative number, and the loop misbehaves silently. Under `-O2`, the compiler may exploit the no-overflow assumption to optimize the loop in ways the programmer did not expect.


The standard fix is to compute the midpoint without overflow:


```
int mid = lo + (hi - lo) / 2;
```


Since `hi >= lo` in the loop, `hi - lo` is non-negative and within range, and adding `lo` to a value in `[0, hi-lo]` cannot overflow.


A 2026-style fix that is also clean under sanitizers and explicit about the unsigned arithmetic uses `size_t`:


```
int contains(const int *arr, size_t n, int target) {
    size_t lo = 0, hi = n;
    while (lo &#x3C; hi) {
        size_t mid = lo + (hi - lo) / 2;
        if (arr[mid] == target) return 1;
        if (arr[mid] &#x3C; target) lo = mid + 1;
        else hi = mid;
    }
    return 0;
}
```


`size_t` is unsigned, so no signed overflow can occur. Note the loop is restructured to use `lo &#x3C; hi` with `hi` as a one-past-the-end exclusive index, which avoids the `hi = mid - 1` step that could otherwise underflow when `mid == 0`.


*Latent UB / Lie #4*: the original signature has `int n`. If a caller has a `size_t` length greater than `INT_MAX` and passes it as `n`, the implicit narrowing converts the value in an *implementation-defined* way (C11/C23 6.3.1.3p3) — on most platforms a wraparound to a negative `int`, but the standard does not require this. Whichever way the conversion goes, the function silently operates on a wrong `n` and the loop misbehaves. The fix to `size_t n` (above) eliminates this hazard at the type-system level.


This is a good example of how a six-line LLM-generated function can carry two Lies at once.


### Think Deeper


**Q1.** The "as-if rule" gives the compiler enormous license. Speculate on what C would look like if the standard *did not* give this license, if the compiler were required to emit exactly the operations the source code specifies, in source order, with no UB exploitation. What benefits and costs would this hypothetical "literal C" have, compared to actual C?


**Discussion:** Several reasonable lines of analysis.


*The benefits of literal C.* A great deal of programmer surprise would disappear. The `sum` example would behave as the programmer expected. Strict aliasing would not be a concern, because the compiler would not be allowed to reorder reads and writes across type-incompatible pointers. The Six Lies would be largely defanged — Lies #1 and #3 in particular depend on the compiler exploiting UB. Programmer mental models would be closer to "C is portable assembler."


*The costs of literal C.* The compiler could not autovectorize loops (autovectorization depends on the as-if rule plus restrict-style reasoning). The compiler could not perform common subexpression elimination across function calls. The compiler could not inline aggressively. Performance for floating-point would degrade because the literal-evaluation order would prevent the compiler from using fused multiply-add and similar fused operations. Performance for integer code would degrade because the compiler could not use modulo arithmetic, could not assume loop bounds were non-negative, could not vectorize. In rough terms: literal C might be 2-3x slower than as-if C on numerical code, and 1.2-1.5x slower on general code.


*The historical compromise.* The C standard committee picked the as-if rule because the early C compiler designers (Ritchie, Johnson, etc.) needed to compete with hand-written assembly on the performance front. Without the as-if rule, C would not have been an acceptable substrate for kernels and runtime systems. The committee accepted UB exploitation as the price of optimizer license.


*The modern reaction.* Some modern languages (Rust, Zig) take a different approach: they preserve much of the as-if-rule license but constrain UB more tightly by giving the type system stronger guarantees (Rust's ownership) or by making "unspecified" the default for the same situations C calls "undefined" (Zig's optional panicking on overflow at compile-time-known-safe paths). These languages are essentially "as-if C with a tighter UB envelope."


*What a working C programmer should take away.* The as-if rule is not going away from C. The compiler will exploit UB. The defense is to write code without UB, with sanitizers in CI to catch the UB you missed. Hating the compiler for doing what the standard allows is unproductive. Learning to read C through the compiler's eyes — the skill this chapter teaches — is productive.


**Q2.** The Six C Lies (introduced in Chapter 1) are framed as "patterns LLMs systematically produce." Argue the case that they are *also* the patterns *human C programmers* systematically produce when working under stress or without modern tools. What would change about how we teach C if we accepted that the Lies are general, not LLM-specific?


**Discussion:** A good answer engages both the framing in Chapter 1 (Lies as LLM-distinctive) and the framing implicit in this exercise (Lies as universal).


*The case that the Lies are universal.* Robert Seacord's CERT C secure-coding rules predate modern LLMs by a decade and address exactly these patterns. Looking at CVE histories of major C codebases, all six Lies appear in human-written code from every decade — Lie #2 (`strncpy` no-NUL trap) is the source of multiple OpenSSH and OpenSSL bugs from the 2000s. Lie #5 (malloc NULL discipline) appears in early Linux kernel commits. Lie #6 (realloc leak) appears in classic textbooks as "a subtle bug." So the patterns are not novel to LLMs; they are the patterns C programmers under time pressure or without modern tools have always made.


*The case that LLM context still matters.* What is new with LLMs is the *frequency* and *consistency*. A junior programmer might make one Lie per chapter of code; an LLM produces the Lies at a uniform rate proportional to lines of code, because the LLM does not learn from one mistake to avoid the next. The Six Lies are also more concentrated in LLM output because the LLM's training corpus weighting tilts toward pre-2015 C consensus.


*What changes if we accept the Lies are general.* The implication is that *C teaching* should center on the Lies regardless of who wrote the code. Specifically:


1. The default compiler invocation taught from Chapter 1 of any C course should be `clang -std=c23 -Weverything -Werror -fsanitize=address,undefined`, not `cc`.
2. The Lies should be taught as a checklist alongside the language features, not as a sidebar.
3. Code review training should include "scan for the Six Lies" as an explicit step.
4. The "fixed-width integer types + `&#x3C;stdckdint.h>`" idiom should be taught as the default, not as an advanced topic.


The current state of C teaching is uneven on this. Older textbooks (K&#x26;R, the original *Expert C*) teach the language without these defaults. Newer textbooks (Gustedt's *Modern C*) come closer. The book you are reading explicitly centers the Lies, on the assumption that they are both LLM-amplified and human-universal.


*A composite answer*: the Lies are general, the LLM context amplifies them, and the cultural shift the book asks for (default sanitizers, `&#x3C;stdckdint.h>`, `memcpy` for type punning) is the same cultural shift good human C programmers were already making for the last decade. The LLM era just makes the cultural shift urgent rather than optional.


## Chapter Summary


This chapter argued that to write modern C, you must think like the compiler. The compiler reads your source code through the lens of the *as-if rule*: it is allowed to produce any executable whose observable behavior matches the abstract machine, under the assumption that the program does not invoke undefined behavior. UB is the largest single license the standard grants the optimizer, and the modern optimizer exploits it aggressively.


We distinguished implementation-defined behavior, unspecified behavior, and undefined behavior. We saw the as-if rule in action through the opening `sum` example, where the compiler deletes a check that depended on signed overflow having a defined result. We saw time-traveling UB, where a future UB can be used by the compiler to reason about earlier code. We traced three of the Six C Lies (#1 strict aliasing, #3 signed overflow, #2 `strncpy` no-NUL trap) through this frame, and saw that the fix is always to *avoid invoking UB* rather than to "detect UB after the fact."


The sanitizers — ASan, UBSan, MSan, TSan — are the compiler's second voice. They turn silent UB into loud runtime failures. Their place in your toolchain is the cultural shift this book asks for: every line of C you ship in 2026 was compiled with `-fsanitize=address,undefined` at some point.


We enumerated the categories of UB most worth memorizing, in rough frequency order: signed overflow, out-of-bounds access, use-after-free, uninitialized read, null deref, strict aliasing, misaligned access, shift out of range, modifying string literals, sequence point violations. Each is a category to scan for in code review.


Chapter 4 picks up where this chapter leaves off, with integer types: the standard's integer-promotion rules, the signed-vs-unsigned story, the fixed-width types from `&#x3C;stdint.h>`, and the C23 additions `_BitInt(N)` and `&#x3C;stdckdint.h>`. Lies #3 and #4 are this territory's daily occupants. Sigrid takes the lead voice in Chapter 4, with a Beacon Avionics 32-bit MCU under MISRA C as the worked context.


You now have the mental tools to read the LLM-generated `swap32f` from Chapter 1's cold-hook and see why it is broken: it invokes strict-aliasing UB, and the compiler is allowed to exploit that. The next chapters give you the tools to write C that does not invite this exploitation.


---


*Next chapter: Integer Types Honestly — Width, Signedness, Promotion, C23 `_BitInt`, `&#x3C;stdckdint.h>`.*

© Socratopia — socratopia.app← PreviousThe Machine Model — Bytes, Words, Endianness, Alignment, PaddingNext →Integer Types Honestly — Width, Signedness, Promotion, C23 `_BitInt`, `<stdckdint.h>`•*Sanitizers are the compiler's second voice — they turn silent UB into loud crashes you can actually debug. Next chapter we walk into integer types, the home territory of Lies #3 and #4.

Download FreeSocratopia · No reading required · No language barrier