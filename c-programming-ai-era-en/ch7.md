# Chapter 7: Strings and the strcpy / strncpy / strlcpy / snprintf Trap


Sigrid is reviewing a colleague's pull request. The colleague added a feature to log diagnostic strings into a fixed-size buffer:


```
void log_event(const char *event) {
    char buf[64];
    strncpy(buf, event, sizeof buf);
    write_to_log(buf);
}
```


Sigrid reads this and rejects the PR. The colleague is confused. "I used `strncpy` so it would not overflow. Isn't that the safe version?"


This is the most common misconception in C string handling. `strncpy` does not, in general, NUL-terminate its destination. If the source string is at least 64 bytes long, the destination buffer receives 64 characters with no terminating NUL. The next time someone calls `strlen(buf)` or `write_to_log(buf)` (where `write_to_log` reads until it sees NUL), the read runs off the end of the buffer, into whatever stack memory follows. Memory corruption. Possible information disclosure. Possible exploitability.


This chapter is about C strings: what they are, how they break, and what to use instead of `strncpy`. Sigrid takes the lead voice here. Beacon Avionics handles strings without dynamic allocation, with explicit bounds, with NUL-termination as a discipline checked by static analysis. This chapter is also Thread C, Lie #2's home: the LLM's reach for `strncpy` as "the safer alternative" is one of the most reliable failure modes in LLM-generated C.


## 7.1 What a C String Is


A C string is a sequence of bytes terminated by a NUL byte (`'\0'`, value 0). The string's *length* is the number of bytes before the NUL. The string's *size* (including the terminator) is `length + 1`.


```
char s[] = "hello";
/* s contains: 'h', 'e', 'l', 'l', 'o', '\0' */
/* strlen(s) == 5 */
/* sizeof(s) == 6 */
```


C strings are not first-class types. The language has no built-in string type. A C string is a `char *` (or `char[]`) by convention, with the NUL terminator as the discipline.


This is the root of nearly every C string bug. Other languages embed length information into the string type (Pascal-style length-prefix, Java's `String`-class object header, Rust's `&#x26;str` slice). C does not. Every C string operation must trust that the NUL terminator is where it should be, and produce strings that maintain the discipline. When the discipline is broken, the next operation reads past the end of the buffer.


### Definition: NUL-Terminated String


A *NUL-terminated string* (sometimes called a *C string*) is a sequence of bytes in memory, ending with a byte of value 0 (`'\0'`). The location of the NUL byte defines the string's length. Functions like `strlen`, `strcpy`, `strcat`, `printf("%s", ...)` find the end of the string by scanning until they encounter the NUL.


In plain language: C strings end with a 0 byte. The length is implicit. If the 0 byte is missing, the string has no defined end, and reads will run past wherever the programmer intended.


### Counted strings


The alternative is a counted-string representation, where the length is stored explicitly:


```
struct CountedString {
    size_t  len;
    char   *data;
};
```


The Redis `sds` (Simple Dynamic Strings) type is a real-world example, with embedded length and capacity. Chapter 22 reads it in production. The advantages: length is O(1), no scan required; appending is O(1) amortized with capacity tracking; embedded NULs are allowed (the string can contain any byte). The disadvantage: incompatible with C standard-library string functions, which expect NUL-terminated input.


A pragmatic project sometimes uses a counted-string type internally and converts to NUL-terminated only when calling into the standard library or external code. This is the pattern Marek uses in his Postgres patch work; this is the pattern Tomás uses in his llama.cpp fork.


## 7.2 The Standard String Functions, By Hazard Class


The C standard library's string functions come in three hazard classes: dangerous, less-dangerous-but-trap-laden, and modern-but-platform-specific.


### Class 1: Dangerous (use rarely or never)


**`strcpy(dst, src)`**, copies `src` (including the NUL terminator) into `dst`. *No bounds check*. If `src` is longer than `dst` can hold, buffer overflow. Compiles to fast code, but unsafe to use on any input you do not control.


```
char buf[10];
strcpy(buf, untrusted_input);   /* buffer overflow if input is long */
```


Never use `strcpy` on untrusted input. Even on trusted input, prefer a bounded alternative.


**`strcat(dst, src)`**, appends `src` to the end of `dst`. *No bounds check*. Same hazard as `strcpy`, plus the requirement to find the end of `dst` first (O(n) per call, so `strcat` in a loop is O(n²) in the destination length).


**`gets(buf)`**, reads a line into `buf`. *No way to specify a bound*. Removed from C11 entirely. Compiler will warn loudly if any code uses it.


**`sprintf(dst, fmt, ...)`**, formatted print into `dst`. *No bounds check*. Use `snprintf` instead.


### Class 2: Less dangerous but trap-laden (use with care)


**`strncpy(dst, src, n)`**, copies at most `n` bytes from `src` to `dst`. *Two traps*:


1. If `src` is at least `n` bytes long (including no NUL within `n` bytes), `dst` is *not* NUL-terminated.
2. If `src` is shorter than `n`, `dst` is padded with NUL bytes up to `n` bytes total. This is the historical purpose of `strncpy`: filling fixed-width records.


Lie #2, the LLM reaches for `strncpy` because it appears safer than `strcpy`, but it has the no-NUL trap. Real CVE examples date from the 1990s onward.


```
char buf[10];
strncpy(buf, "0123456789xxxxxx", 10);  /* buf = "0123456789", no NUL */
size_t len = strlen(buf);              /* runs off the end */
```


Sigrid's discipline: if `strncpy` must be used (legacy code, MISRA constraints), always follow with an explicit `dst[n - 1] = '\0';` to force NUL-termination:


```
char buf[10];
strncpy(buf, src, sizeof buf - 1);
buf[sizeof buf - 1] = '\0';   /* belt and suspenders */
```


Even with this, `strncpy` is overkill. The modern alternatives (Class 3) are cleaner.


**`strncat(dst, src, n)`**, appends up to `n` bytes from `src` to `dst`. *Trap*: `n` is the maximum number of bytes to copy, *not* the maximum size of `dst`. The function will always NUL-terminate, but only if `dst` has room. If `dst` is already full, the NUL terminator goes past the end of the buffer.


**`memcpy(dst, src, n)`**, copies `n` bytes verbatim. Not a string function (does not look at NUL). Safe when you know the byte count exactly. Used for binary data, structs, packed buffers.


### Class 3: Modern and recommended (use these)


**`snprintf(dst, size, fmt, ...)`**, formatted print into `dst`, bounded by `size`. Always NUL-terminates if `size > 0`. Returns the number of bytes that would have been written (excluding NUL) if `dst` were large enough; this lets you detect truncation.


```
char buf[64];
int n = snprintf(buf, sizeof buf, "event=%s code=%d", event, code);
if (n &#x3C; 0 || (size_t)n >= sizeof buf) {
    /* error or truncation */
}
```


For most string-construction tasks in 2026, `snprintf` is the right tool. Reach for it by reflex.


**`strlcpy(dst, src, size)`**, copies `src` to `dst`, bounded by `size`. Always NUL-terminates if `size > 0`. Returns the length of `src`, so the caller can detect truncation by checking `strlcpy(...) >= size`.


`strlcpy` originated in OpenBSD in 1998. It was finally standardized in POSIX-2024 and is available in libc on Linux (glibc 2.38+), macOS (always), FreeBSD, OpenBSD. If your target platform has it, prefer `strlcpy` over `strncpy`. If your target does not (older Linux), polyfill it:


```
size_t my_strlcpy(char *dst, const char *src, size_t size) {
    size_t src_len = strlen(src);
    if (size > 0) {
        size_t copy_len = (src_len &#x3C; size - 1) ? src_len : size - 1;
        memcpy(dst, src, copy_len);
        dst[copy_len] = '\0';
    }
    return src_len;
}
```


**`strlcat(dst, src, size)`**, appends `src` to `dst`, bounded by `size` (the total size of the destination buffer). Always NUL-terminates. The counterpart to `strlcpy`.


**`memmove(dst, src, n)`**, like `memcpy`, but handles overlapping source and destination correctly. Use when the buffers might overlap.


### Class 4: Sigrid's MISRA-friendly alternatives


For Beacon Avionics, even `snprintf` is sometimes too dynamic, the format string may invoke locale-dependent behavior, the variadic arguments may have type mismatches, and the implementation may allocate internally on some platforms. Sigrid uses:


- *Hand-rolled bounded copy* with `memcpy` and explicit length tracking:

```
void safe_copy(char *dst, size_t dst_size, const char *src, size_t src_len) {
    if (dst_size == 0) return;
    size_t copy_len = (src_len &#x3C; dst_size - 1) ? src_len : dst_size - 1;
    memcpy(dst, src, copy_len);
    dst[copy_len] = '\0';
}
```
- *Bounded integer-to-string conversion* without `printf`:

```
size_t safe_uint_to_str(char *dst, size_t dst_size, uint32_t value) {
    char tmp[11];  /* uint32_t maxes at 10 digits */
    size_t len = 0;
    do {
        tmp[len++] = '0' + (value % 10);
        value /= 10;
    } while (value > 0);
    if (len >= dst_size) {
        if (dst_size > 0) dst[0] = '\0';
        return 0;
    }
    for (size_t i = 0; i &#x3C; len; i++) {
        dst[i] = tmp[len - 1 - i];
    }
    dst[len] = '\0';
    return len;
}
```


These hand-rolled versions are auditable by Frama-C and other qualified static analyzers. The `snprintf` family is not always certifiable in safety-critical contexts because of its complexity.


## 7.3 Lie #2 in Action


Here is the canonical Lie #2 scenario, as it appears in real CVE histories.


An LLM is asked to write a function that copies a name from a user-supplied input into a fixed-size record:


```
struct Record {
    char name[32];
    int  age;
};

void set_name(struct Record *r, const char *input) {
    strncpy(r->name, input, sizeof r->name);
}
```


The function looks safe. The `sizeof r->name` bounds the copy. The LLM produced a "bounded" copy, which is "safer than `strcpy`."


The bug surfaces when `input` is at least 32 characters. `r->name` receives 32 bytes with no NUL. Subsequent code that reads `r->name` as a C string (`printf("%s", r->name)`, `strlen(r->name)`, `strcpy(buf, r->name)`) reads past the end of the 32-byte field, into the adjacent `age` field, and possibly beyond.


The bug is hard to detect by inspection. The function looks correct. The test suite probably uses short names (under 32 characters). Production deploys with a customer named "Konstantinos Papadimitriou-Bartholomew-Smith" (35 characters), and the next operation reads garbage. If the next-after-`age` memory happens to contain attacker-controlled data, the function leaks that data through whatever `printf` exposes.


The 2026 fix:


```
void set_name(struct Record *r, const char *input) {
    snprintf(r->name, sizeof r->name, "%s", input);
    /* or, if available: */
    /* strlcpy(r->name, input, sizeof r->name); */
}
```


Both always NUL-terminate. `snprintf` returns the original length, so the caller can detect truncation:


```
int n = snprintf(r->name, sizeof r->name, "%s", input);
if (n &#x3C; 0 || (size_t)n >= sizeof r->name) {
    return ERR_NAME_TOO_LONG;
}
```


This is the pattern to internalize. *Reach for `snprintf` or `strlcpy` by reflex.* *Reach for `strncpy` only with conscious justification, always followed by explicit NUL-termination.*


## 7.4 String Literals and Their Surprising Lifetime


A *string literal* in C source code (`"hello"`) is an array of `char` with static storage duration, NUL-terminated, with the value of the quoted bytes. Important properties:


- The array lives for the entire program lifetime.
- Modifying a string literal is *undefined behavior*. The compiler is allowed to place literals in read-only memory; modification may trap.
- Two identical literals may or may not share storage. The standard allows either; most compilers share.


```
char *p = "hello";       /* p points into static storage */
p[0] = 'H';              /* UB: modifying a string literal */

char arr[] = "hello";    /* arr is a modifiable copy */
arr[0] = 'H';            /* OK: arr is a regular char array */
```


The distinction between `char *p = "hello"` (pointer to static-storage literal) and `char p[] = "hello"` (initialized array) is subtle but important. The former is read-only; the latter is modifiable.


C23 strengthened the recommended type of string literals: in C23, `auto p = "hello";` deduces `const char *`, encouraging const-correctness. Pre-C23 code often used `char *` for literals, which is technically allowed but is the cause of many "can I modify this?" mistakes.


Modern style: use `const char *` for parameters that take string literals; use `char *` only for buffers the function writes into:


```
void log_event(const char *event);              /* event is read-only */
size_t format_name(char *buf, size_t size, const char *first, const char *last);
```


## 7.5 UTF-8 in 2026


The world is UTF-8 in 2026. Linux, macOS, modern Windows, every JSON API, every web protocol, every text file you are likely to encounter — UTF-8. C's string functions operate on byte sequences, not on Unicode code points or grapheme clusters, so most string operations are *naturally* UTF-8 safe: `strcpy` copies bytes, `strlen` counts bytes (not code points), `strcmp` compares lexicographically by bytes (which matches the UTF-8 codepoint ordering for ASCII-only strings and is generally consistent with code-point ordering for non-ASCII strings as well).


What is *not* UTF-8 safe:


- `toupper`, `tolower` and similar `&#x3C;ctype.h>` functions: ASCII-only.
- `isalpha`, `isdigit`: ASCII-only.
- Locale-dependent functions (`strcoll`, `wcscoll`): depend on the locale, not robust UTF-8 handling.


For real Unicode work (case conversion, normalization, grapheme-cluster iteration), use a library: ICU is the standard, with smaller alternatives like utf8proc or libgrapheme. The C standard library is not a Unicode library; pretending it is leads to silent breakage in non-ASCII contexts.


C23 added UTF-8 string literals: `u8"hello"` is a `char8_t` array (or `unsigned char` array, depending on the implementation) explicitly typed as UTF-8. Use this for code that needs to distinguish UTF-8 from arbitrary `char` data.


### Common Misconception: "`strlen` returns the size of the buffer"


`strlen(s)` returns the number of bytes between `s` and the first NUL byte, not the size of the underlying allocation. For a buffer that holds binary data (or any bytes including embedded NULs), `strlen` will stop at the first zero byte and undercount; for a buffer that is *not* NUL-terminated, `strlen` will read past the end of the allocation and invoke UB. The size of a buffer is a fact you must track separately — usually as a `size_t` companion variable, or by using a length-prefixed string type like Redis's `sds` (Chapter 22). Treating `strlen` as "the length of this thing" is the most common source of Lie #2 bugs.


## 7.X Exercises


### Concept Check


**Q1.** What is the trap with `strncpy`?


**Answer:** `strncpy(dst, src, n)` does not NUL-terminate `dst` when `src` is at least `n` bytes long (no NUL byte within the first `n` bytes of `src`). Code that subsequently treats `dst` as a NUL-terminated C string reads past the buffer's end, into adjacent memory. This is Lie #2 — the LLM-favorite mistake of reaching for `strncpy` as a "safer" alternative to `strcpy`. The modern alternatives are `snprintf` and `strlcpy`, which always NUL-terminate.


**Q2.** What is the difference between `char *p = "hello";` and `char p[] = "hello";`?


**Answer:**


- `char *p = "hello";` declares `p` as a pointer to a string literal in static storage. The literal lives for the program's lifetime, and modifying it (`p[0] = 'H'`) is undefined behavior. The compiler may place the literal in read-only memory.
- `char p[] = "hello";` declares `p` as an array of 6 chars (5 letters + NUL), initialized from the literal. `p` is a regular modifiable array; modifying it is fine.


In modern C, prefer `const char *p = "hello";` for the first form, making the read-only nature visible to the compiler.


**Q3.** Why is `snprintf` preferred over `strncpy` in modern C?


**Answer:** Three reasons:


1. `snprintf` always NUL-terminates the destination (assuming size > 0), eliminating the NUL-trap of `strncpy`.
2. `snprintf` returns the number of bytes that would have been written, allowing the caller to detect truncation.
3. `snprintf` accepts a format string, making it useful for both copying and constructing strings (e.g., `snprintf(buf, sz, "%s-%d", name, id)`).


The only context where `strncpy` is still appropriate is the historical one: filling fixed-width records with NUL-padding when the source is shorter than the field size, intended for binary file formats or hardware register layouts.


**Q4.** When you write `char arr[] = "hello"`, what is `sizeof(arr)`?


**Answer:** `sizeof(arr) == 6`: 5 bytes for the letters `h`, `e`, `l`, `l`, `o`, plus 1 byte for the NUL terminator. The initializer determines the array's size, including the NUL.


### Application Problems


**Q1.** Tomás writes a CPython C extension function that receives a string from Python and stores it in a fixed-size cache key:


```
struct CacheKey {
    char key[64];
};

void make_key(struct CacheKey *k, const char *input) {
    strncpy(k->key, input, sizeof k->key);
}
```


Identify the bug (Lie #2) and propose three different fixes, comparing their trade-offs.


Hint
What if `input` is exactly 64 characters? Exactly 65? Containing UTF-8 multi-byte characters near the boundary?


**Answer:** Lie #2: if `input` is at least 64 bytes long without a NUL in those bytes, `k->key` is not NUL-terminated. Subsequent uses of `k->key` as a C string read past the end.


*Fix 1: `snprintf`*.


```
void make_key(struct CacheKey *k, const char *input) {
    snprintf(k->key, sizeof k->key, "%s", input);
}
```


Trade-offs: always NUL-terminates. Silently truncates on too-long input (no error returned). The format string `"%s"` has slight overhead vs. `strlcpy` (parsing the format) but the gap is negligible in practice.


*Fix 2: `strlcpy` with truncation detection*.


```
int make_key(struct CacheKey *k, const char *input) {
    size_t src_len = strlcpy(k->key, input, sizeof k->key);
    if (src_len >= sizeof k->key) {
        return -1;  /* truncation occurred */
    }
    return 0;
}
```


Trade-offs: always NUL-terminates. Caller can detect truncation. Requires `strlcpy` to be available (POSIX-2024, or polyfilled).


*Fix 3: `strncpy` with explicit NUL*.


```
void make_key(struct CacheKey *k, const char *input) {
    strncpy(k->key, input, sizeof k->key - 1);
    k->key[sizeof k->key - 1] = '\0';
}
```


Trade-offs: works without `strlcpy`. The `-1` and explicit NUL are the discipline that makes `strncpy` safe. Pads with NULs if input is shorter (rarely the desired behavior). Bulkier than Fix 1.


*UTF-8 boundary concern*, relevant for all three fixes: if `input` contains UTF-8 multi-byte characters near the truncation boundary, the truncation may split a multi-byte character in half, leaving an invalid UTF-8 sequence in `k->key`. None of the fixes above prevent this. If valid UTF-8 in `k->key` is required, the function must validate UTF-8 boundaries and either reject too-long inputs or truncate at a valid codepoint boundary:


```
int make_key(struct CacheKey *k, const char *input) {
    size_t input_len = strlen(input);
    if (input_len >= sizeof k->key) {
        return -1;  /* reject too-long instead of silently truncating */
    }
    memcpy(k->key, input, input_len);
    k->key[input_len] = '\0';
    return 0;
}
```


This is the safest pattern: reject inputs that would require truncation, eliminating both the no-NUL trap and the UTF-8 boundary risk. The caller must handle the rejection.


**Q2.** Sigrid is writing a log function for Beacon Avionics. MISRA C 2012 Rule 21.6 forbids `&#x3C;stdio.h>` (because of locale dependence and dynamic memory). Sigrid needs to log strings to a fixed-size buffer, including some integer-formatted values. Write a MISRA-compliant function with the signature:


```
size_t log_format(char *buf, size_t buf_size, const char *prefix, uint32_t code);
```


The function should produce strings like `prefix_42`, NUL-terminated, returning the length written (excluding NUL), or 0 if the buffer is too small.


**Answer:**


```
#include &#x3C;stddef.h>
#include &#x3C;stdint.h>
#include &#x3C;string.h>

static size_t uint_to_str(char *dst, size_t dst_size, uint32_t value) {
    char tmp[11];   /* uint32_t maxes at 4294967295, 10 digits + NUL */
    size_t len = 0u;
    do {
        tmp[len] = (char)('0' + (char)(value % 10u));
        len++;
        value /= 10u;
    } while (value > 0u);
    if ((len + 1u) > dst_size) {
        return 0u;
    }
    /* tmp is in reverse order; copy in forward order */
    for (size_t i = 0u; i &#x3C; len; i++) {
        dst[i] = tmp[len - 1u - i];
    }
    dst[len] = '\0';
    return len;
}

size_t log_format(char *buf, size_t buf_size, const char *prefix,
                  uint32_t code) {
    if ((buf == NULL) || (prefix == NULL) || (buf_size == 0u)) {
        return 0u;
    }
    size_t prefix_len = strlen(prefix);
    /* Need room for prefix + "_" + uint32_max-digits + NUL */
    if ((prefix_len + 1u + 11u) > buf_size) {
        if (buf_size > 0u) {
            buf[0] = '\0';
        }
        return 0u;
    }
    memcpy(buf, prefix, prefix_len);
    buf[prefix_len] = '_';
    size_t code_len = uint_to_str(&#x26;buf[prefix_len + 1u],
                                   buf_size - prefix_len - 1u, code);
    if (code_len == 0u) {
        buf[0] = '\0';
        return 0u;
    }
    return prefix_len + 1u + code_len;
}
```


MISRA notes Sigrid would record:


- No `&#x3C;stdio.h>`. The function uses only `&#x3C;string.h>` for `strlen` and `memcpy` (both allowed under MISRA 21.x exceptions).
- All integer literals have `u` suffix where unsigned is intended (MISRA 7.2).
- Explicit casts from `uint32_t` to `char` (MISRA 10.x).
- No `goto`, no recursion.
- All branches return explicitly.
- The function's contract is documented: returns 0 on any failure (NULL pointer, zero-size buffer, insufficient space). The caller checks the return.


For Beacon Avionics, this function would also be paired with Frama-C ACSL annotations specifying the postconditions (NUL-terminated output on success, return-value semantics) and a coverage-tested unit test. The kind of code Sigrid ships every day.


**Q3.** Find the bug in the following function and explain it.


```
char *trim_trailing_whitespace(char *s) {
    size_t len = strlen(s);
    while (len > 0 &#x26;&#x26; isspace(s[len - 1])) {
        s[len - 1] = '\0';
        len--;
    }
    return s;
}
```


**Answer:** Two issues, one definite and one latent.


*Definite issue*: `isspace` from `&#x3C;ctype.h>` takes an `int` argument and is defined for `unsigned char` values or the special value `EOF`. If `s[len - 1]` is a `char` that is signed (default on x86 and x86-64), and the character has a value outside the ASCII range (e.g., a UTF-8 continuation byte with the high bit set), the `char` is sign-extended to a negative `int`, and `isspace(negative)` is undefined behavior. The fix:


```
while (len > 0 &#x26;&#x26; isspace((unsigned char)s[len - 1])) { ... }
```


The cast to `unsigned char` first, then implicit conversion to `int`, gives a value in the range `[0, 255]` which is what `isspace` expects.


*Latent issue*: the function takes a `char *` and modifies it in place. If a caller passes a string literal (`trim_trailing_whitespace("hello   ")`), the write `s[len - 1] = '\0'` is undefined behavior (modifying a string literal). The function's signature should communicate that it writes to its argument; the modern convention is `char *trim_trailing_whitespace(char s[static 1])` or simply documenting the contract: "the argument must be a modifiable string."


A safer alternative is to take a length parameter and modify only what is given:


```
size_t trim_trailing_whitespace(char *s, size_t len) {
    while (len > 0 &#x26;&#x26; isspace((unsigned char)s[len - 1])) {
        s[len - 1] = '\0';
        len--;
    }
    return len;
}
```


This makes the contract explicit and handles cases where `s` is a buffer with a known length rather than a NUL-terminated string.


### Think Deeper


**Q1.** C's string model — NUL-terminated, length-implicit — has been criticized for decades as the source of countless buffer overflows. Modern languages (Pascal, Ada, and essentially every mainstream language designed after 1990) use counted strings. Yet C's model has survived. Why? What would be required for C to adopt counted strings at the language level?


**Discussion:**


*Why C's string model survived.* Several reinforcing reasons.


1. *Backward compatibility.* Every existing C library, every operating-system API, every existing codebase assumes NUL-terminated strings. Switching to counted strings would invalidate all of it.
2. *Encoding simplicity.* NUL-terminated strings have a one-pointer representation. Counted strings need (pointer, length), which is 16 bytes on 64-bit systems versus 8. The size doubles. For applications with many small strings (compilers, parsers), this is a real cost.
3. *Cultural inertia.* C programmers grew up with NUL-terminated strings. The standard library, the textbooks, the conventional patterns all assume them.
4. *Interoperability.* Every other language that ships C-compatible APIs (Rust's `CStr`, Python's `bytes`, Go's `C.CString`) maintains conversion functions to NUL-terminated form. The world has standardized on the convention as a lingua franca.


*What would be required for C to adopt counted strings.*


The language would need a new type (`string` or similar) distinct from `char *`. Existing code would not benefit unless it was updated to use the new type. The standard library would need to grow string-typed analogs of every function (`str_copy`, `str_compare`, etc., distinct from `strcpy`, `strcmp`). The new type would need to coexist with `char *` for decades.


Alternatively, a *library* type could provide the abstraction. Redis's `sds` is such a library type, restricted to that project. A standardized library type — say, `string_view` (read-only) and `string` (owned, mutable) — could be added as a separate header without disturbing existing code. This is closer to the C++ approach with `std::string` and `std::string_view`.


*The likely outcome.* C will not adopt counted strings at the language level. Projects that need them adopt them via library types. The standard library will not change. The hazards of NUL-terminated strings remain, mitigated by the modern toolchain (snprintf, strlcpy, sanitizers, static analyzers).


*A working programmer's takeaway.* Accept the NUL-terminated reality. Default to `snprintf` and `strlcpy`. Use a counted-string library type internally if your project handles many strings or needs O(1) length. Convert to NUL-terminated form at the boundaries.


**Q2.** Sigrid's MISRA-compliant `safe_uint_to_str` and similar hand-rolled functions look pedantic to a junior reading them. Argue both that the pedantry is justified — and that it can become a kind of cargo-cult that obscures rather than clarifies code. Where is the line?


**Discussion:**


*The case that the pedantry is justified.* Sigrid is writing code that lives for decades, runs in safety-critical contexts, and must pass qualified static analysis. Each pedantic detail (the `u` suffix, the explicit cast, the NULL check, the return-value documentation) is enforced by the analyzer and would produce a finding if omitted. The pedantry is not stylistic preference; it is the rule of the codebase.


*The case that it can become cargo-cult.* In non-safety-critical contexts, the pedantry overhead can obscure the function's logic. A 20-line implementation of "convert int to string" is harder to read than a one-line `snprintf` call, and the reader has to mentally re-verify the pedantry rather than trust the standard library. Worse, the pedantic version can be *less* secure than the standard one: hand-rolled buffer handling has its own bugs (off-by-one errors, missed NUL termination, etc.) that the standard library has been debugged for decades.


*Where the line is.* The line is the *context*:


- *Safety-critical, regulated, qualified-toolchain code*: the pedantry is mandatory. Sigrid's style is appropriate. Reviewers and tools will enforce it.
- *Production server / library code*: a middle ground. Defensive checks at the boundary (validate input, document contracts), but use the standard library functions inside. Do not reinvent `snprintf`.
- *Application / scripting code*: the standard library functions are fine; the pedantry is overhead with no commensurate benefit.


*A working programmer's takeaway.* Match the style to the context. Do not write Sigrid's style in code that does not need it; do not write naive style in code that does. The skill is recognizing which context you are in.


## Chapter Summary


This chapter covered the C string model and its hazards. A C string is a NUL-terminated byte sequence; the NUL is the only indicator of length, and operations that produce strings must maintain the NUL discipline. The standard library has dangerous functions (`strcpy`, `strcat`, `gets`, `sprintf`), trap-laden but usable ones (`strncpy`, `strncat`), and modern preferred ones (`snprintf`, `strlcpy`, `strlcat`, `memcpy`, `memmove`).


Lie #2 took center stage: the LLM reaches for `strncpy` because it appears safer than `strcpy`, but `strncpy` does not NUL-terminate when the source matches or exceeds the bound. The pattern is one of the most reliable LLM failure modes in real CVE histories.


Sigrid's MISRA-style discipline appeared as a sidebar: hand-rolled bounded copies, hand-rolled integer-to-string functions, no `&#x3C;stdio.h>`, every operation explicit and auditable by a qualified static analyzer. The discipline is appropriate to the context — safety-critical avionics — and would be cargo-cult in a non-safety-critical setting.


UTF-8 is the byte-level world in 2026; C's string functions naturally work on UTF-8 byte sequences for most operations. Functions like `toupper` and `isalpha` are ASCII-only and do not handle Unicode properly; for real Unicode work, use a library like ICU.


Chapter 8 picks up where this chapter leaves off, with the memory model and aliasing. Lie #1 (strict aliasing via pointer cast) is that chapter's home, with Marek's voice on ownership-by-convention across thirty years of Postgres code. After Chapter 8, Part II is complete; the language sharp edges have all been mapped.


Chapter 10 returns to allocation (`malloc`, `calloc`, `realloc`, `free`), where Lies #5 and #6 live. The string discipline of this chapter is a prerequisite — many `malloc` patterns are paired with string copies (`strdup`, dynamic string buffers, `realloc`-grow patterns). Get string copying right, and the allocation patterns become tractable.


---


*Next chapter: The Memory Model — Lifetime, Ownership, restrict, Aliasing, Type-Based Aliasing Rules.*

© Socratopia — socratopia.app← PreviousPointers, Arrays, and the Decay StoryNext →The Memory Model — Lifetime, Ownership, restrict, Aliasing, Type-Based Aliasing Rules•*Strncpy is not the safe strcpy — burn that one in for the next decade. Next chapter steps into the memory model and aliasing rules, the home of Lie #1, with Marek's ownership-by-convention voice leading.

Download FreeSocratopia · No reading required · No language barrier