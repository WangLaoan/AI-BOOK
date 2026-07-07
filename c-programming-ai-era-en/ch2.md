# Chapter 2: The Machine Model — Bytes, Words, Endianness, Alignment, Padding


In Chapter 1 we said that C is the language of the substrate, and we showed six lines of code that would silently corrupt under `-O2`. We promised that Part I would give you the mental tools to see why. This chapter delivers the first half of those tools: a picture of what your source program looks like *as bytes in the machine*. Chapter 3 will then deliver the second half, which is what the compiler is *allowed to assume* about those bytes.


C is sometimes called a "portable assembler," and that label captures something true and something misleading. The true part is that C exposes the machine model directly: bytes, addresses, alignment, the difference between writing 4 bytes and 8 bytes, the layout of structs in memory. Few other widely used languages expose these things at all; even Rust, which is close to C in many ways, hides the layout details behind `#[repr]` annotations and abstracts away pointer arithmetic. C does not abstract. C says: this is the machine, here are its bytes, you reason about them.


The misleading part is that "portable assembler" suggests C is a thin syntactic wrapper over assembly. It is not. The C standard defines an *abstract machine* that does not exactly match any real CPU. The standard lets the compiler do anything it wants, as long as the observable behavior of the program matches what the abstract machine would have produced. This gap between the abstract machine and the real CPU is exactly where the modern optimizer lives, and exactly where the Six Lies have their teeth. We will see Chapter 3 land on this gap.


For this chapter, we work below the gap, at the level of bytes and machines. The C abstract machine *does* commit to certain things about the machine: a byte is at least 8 bits, an `int` is at least 16 bits, addresses point to bytes, objects have addresses, structs are laid out left-to-right (with padding allowed). We need to know these things to write C that does not lie to itself.


## 2.1 What Is a Byte?


The fundamental unit of addressable memory in C is the *byte*. A byte is the smallest unit of storage that has its own address. In every modern system you will encounter, a byte is 8 bits. The C standard does not actually require this; it requires `CHAR_BIT >= 8`, leaving room for historical machines where a byte was 9 or 12 bits. In 2026, you may treat `CHAR_BIT == 8` as a working assumption, and check `#if CHAR_BIT != 8` at the top of your code if you want to be defensive.


A byte has a value between 0 and 255 when interpreted as `unsigned char`, or between `-128` and `127` when interpreted as `signed char`. The plain type `char` is either signed or unsigned, depending on the platform: on x86 and x86-64, plain `char` is signed; on ARM (including all Apple Silicon and most current ARM SoCs), plain `char` is unsigned by default. *This matters.* Code that assumes one or the other will fail to port. The rule of thumb: if you want a byte that represents text or raw bytes, use `char` (and do not do arithmetic on it that depends on sign). If you want a byte with a known numeric range, use `unsigned char` or `signed char` explicitly.


### Definition: Byte


A *byte* in C is the smallest unit of addressable storage, with size `CHAR_BIT` bits (at least 8). The types `char`, `signed char`, and `unsigned char` are exactly one byte wide. The `sizeof` operator returns the size of an object in bytes; by definition, `sizeof(char) == 1`.


In plain language, a byte is what an address points to. Every C pointer you take refers to a byte at some specific address. When you increment a `char *` by 1, you get the next byte. When you increment an `int *` by 1, you get the next byte after the end of the `int` (which is `sizeof(int)` bytes further down the address space). Pointer arithmetic in C is scaled by the size of the pointed-to type, and the scaling unit is the byte.


The "byte" in C is *not* the same as the "byte" in network protocols or file formats, although they usually coincide. Network protocols speak of *octets* (exactly 8 bits) to avoid ambiguity. C bytes are usually octets in 2026 but were not always so historically.


## 2.2 Words and Their Discontents


Above the byte sits the *word*. The word is the size that the CPU prefers to operate on natively. On a 64-bit system, the word is 64 bits (8 bytes). On a 32-bit microcontroller, the word is 32 bits (4 bytes). On an 8-bit microcontroller like an old AVR, the word is 8 bits.


In C, the *integer types* relate to words but do not exactly equal them. The standard defines:


| Type | Minimum width (bits) | Typical width on 64-bit Linux/macOS |
|---|---|---|
| `char` | 8 | 8 |
| `short` | 16 | 16 |
| `int` | 16 | 32 |
| `long` | 32 | 64 (Linux/macOS), 32 (Windows) |
| `long long` | 64 | 64 |
| `size_t` | platform-dependent | 64 |
| `intptr_t` | width of pointer | 64 |


This table is the source of much sorrow. The width of `int` is 32 bits on every system you are likely to use in 2026, but the standard only requires 16. The width of `long` differs between Windows (32 bits) and Linux/macOS (64 bits) on 64-bit hardware, which is why portable code that wants 64-bit integers uses `int64_t` or `long long`, not `long`. The width of `size_t` is platform-dependent and equals the width of an address on every reasonable system.


The right rule for 2026: if you care about width, use the fixed-width types from `&#x3C;stdint.h>` (`int8_t`, `int16_t`, `int32_t`, `int64_t`, and their unsigned variants). If you care about size of allocations or array indices, use `size_t`. If you care about something pointer-shaped, use `uintptr_t`. Reach for the plain types (`int`, `long`, `unsigned`) only when interfacing with code that uses them, or when you genuinely have a value whose minimum-width semantics suit the type.


Chapter 4 will dig into the integer types in detail, including the conversion rules that catch LLMs. For now, hold this picture: a *word* is what the CPU likes; a C *type* is what you ask for; the compiler maps your types onto the machine's words, sometimes invisibly padding to keep alignment.


## 2.3 Endianness


When you write a 4-byte integer to memory, which byte goes first?


On most CPUs in 2026 — x86, x86-64, ARM (in its common configurations), Apple Silicon, RISC-V — the answer is *little-endian*: the least significant byte is at the lowest address.


```
uint32_t x = 0x12345678;
//                 ^^^^^^^^
//                 byte values, MSB to LSB: 12, 34, 56, 78

// In little-endian memory, this is stored as:
//   address+0: 0x78
//   address+1: 0x56
//   address+2: 0x34
//   address+3: 0x12
```


The "least significant byte first" choice can be remembered with the picture: *the bytes in memory match the order you'd write the number in if you were writing it from the right end*. Big-endian, by contrast, stores the most significant byte at the lowest address — the order you would read the number in if reading from left to right, the "natural" order for humans:


```
// In big-endian memory, 0x12345678 is stored as:
//   address+0: 0x12
//   address+1: 0x34
//   address+2: 0x56
//   address+3: 0x78
```


Endianness is invisible to a program that only reads and writes integers through the proper integer types. The compiler emits the right instructions for the platform; `x = 0x12345678; printf("%x", x);` always prints `12345678` regardless of endianness. Endianness only becomes visible when you *reinterpret bytes*: when you read a `uint32_t` by looking at four `char`s at the same address, when you write a binary file format with a fixed byte order, when you receive network data, when you marshal data between two machines with different endianness.


### Definition: Endianness


*Endianness* is the convention by which a multi-byte value is laid out in memory. In *little-endian* layout, the least significant byte is at the lowest address. In *big-endian* layout, the most significant byte is at the lowest address. The "endian" terminology is from Jonathan Swift's *Gulliver's Travels*, where two factions disagreed about which end of an egg to crack.


In plain language: when you store a number that spans more than one byte, you have to pick an order for those bytes in memory. Different CPU families pick differently. The choice is not visible in your C source code until you reach into the bytes directly.


### Network byte order


Network protocols standardize on big-endian byte order, which is called *network byte order* in this context. The functions `htonl`, `htons`, `ntohl`, `ntohs` (host-to-network long/short, network-to-host long/short) convert between host endianness and network byte order. On a big-endian host these functions are no-ops; on a little-endian host they reverse the bytes.


```
#include &#x3C;arpa/inet.h>

uint32_t host_value = 0x12345678;
uint32_t net_value = htonl(host_value);

// On a little-endian host:
//   host_value bytes: 78 56 34 12 (in memory)
//   net_value bytes:  12 34 56 78 (in memory, ready to send)
```


When you write code that touches binary file formats or network packets, you must think about byte order. Endianness bugs are a classic source of "works on my machine, fails on yours" trouble. The defensive style is to always specify endianness explicitly in serialization code, using `htonl`/`ntohl` or equivalent, even when the source and destination machines happen to share endianness.


### Detecting endianness at runtime


```
#include &#x3C;stdio.h>
#include &#x3C;stdint.h>

int main(void) {
    uint32_t x = 1;
    unsigned char *p = (unsigned char *)&#x26;x;
    if (p[0] == 1) {
        printf("little-endian\n");
    } else if (p[3] == 1) {
        printf("big-endian\n");
    } else {
        printf("something weird (mixed?)\n");
    }
    return 0;
}
```


The cast from `uint32_t *` to `unsigned char *` is legal under strict aliasing rules; `char` and its variants are the universal alias exception in C (see Chapter 8). On every common CPU, this prints `little-endian`. Big-endian holdouts in 2026 are mainly older POWER systems and some network appliances.


### Detecting endianness at compile time


C23 added `__STDC_ENDIAN_LITTLE__`, `__STDC_ENDIAN_BIG__`, and `__STDC_ENDIAN_NATIVE__` as standard macros, which let you write portable endian-aware code:


```
#include &#x3C;stdbit.h>

#if __STDC_ENDIAN_NATIVE__ == __STDC_ENDIAN_LITTLE__
    // little-endian path
#elif __STDC_ENDIAN_NATIVE__ == __STDC_ENDIAN_BIG__
    // big-endian path
#else
    #error "unsupported endianness"
#endif
```


Before C23, you had to detect endianness either at runtime (as above) or with compiler-specific macros (`__BYTE_ORDER__` in GCC and clang). In 2026, prefer the C23 macros when your toolchain supports them; fall back to the GCC/clang macros otherwise.


## 2.4 Alignment


Not every byte address is suitable for every type.


If you ask the CPU to read a 4-byte integer from an address that is a multiple of 4, the read happens in one machine instruction. If you ask the CPU to read a 4-byte integer from an address that is *not* a multiple of 4, what happens depends on the CPU:


- On x86 and x86-64, the read works, but is sometimes slower (the CPU does two reads internally and stitches the result).
- On ARM (older configurations) and many embedded CPUs, the read either traps or returns garbage. The kernel may emulate the unaligned read at a large performance cost, or may signal SIGBUS.
- On every CPU, the C standard says the behavior is *undefined* if you read or write an object through a pointer that is misaligned for the object's type.


This last point is the crucial one for our purposes. The C standard does not promise that unaligned access works. The compiler is allowed to assume your pointers are properly aligned for their types. If you violate that assumption, the compiler is free to generate code that crashes, returns wrong results, or skips the access entirely.


### Definition: Alignment


The *alignment requirement* of a type T, denoted `_Alignof(T)`, is the smallest power-of-2 value `a` such that every object of type T must have an address divisible by `a`. Common alignments on a 64-bit system:


| Type | Alignment (bytes) |
|---|---|
| `char` | 1 |
| `short` | 2 |
| `int` | 4 |
| `int64_t`, `double`, `void *` | 8 |
| `long double` | 8 or 16 (platform-dependent) |
| `_Alignas(16) T` | 16 (programmer-requested) |
| `max_align_t` (the strictest standard alignment) | 8 or 16 |


In plain language: each type has a "preferred address divisor." A `uint32_t` likes addresses divisible by 4. A `double` likes addresses divisible by 8. If you put a `uint32_t` at an address not divisible by 4, you have stepped outside the C standard's guarantees.


The compiler enforces this for *normal* allocations: when you write `int x;`, the compiler picks an aligned address. When you allocate with `malloc`, the returned pointer is aligned for any standard type (specifically, for `max_align_t`). When you place a `uint32_t` field inside a struct, the compiler pads to keep alignment. The places where misalignment sneaks in are:


1. *Pointer casts that change the pointed-to type.* You cast a `char *` to `uint32_t *` without checking that the `char *` was at an aligned address.
2. *Custom memory pools.* You write your own allocator and forget to align allocations.
3. *Binary file formats with packed fields.* You read a 4-byte value from a non-aligned offset in a buffer.
4. *Network protocols with packed headers.* Same problem.


For cases 3 and 4, the modern style is to use `memcpy` to extract values, which the compiler turns into an unaligned-load instruction on platforms that support it:


```
// Safe under strict aliasing AND alignment, even on ARM:
uint32_t value;
memcpy(&#x26;value, &#x26;buffer[offset], sizeof value);
```


This is one of the most useful single idioms in modern C. Memorize it. Chapter 8 develops the alignment-and-aliasing story in depth.


### `_Alignof` and `_Alignas`


C11 introduced `_Alignof(T)` (the alignment of type T) and `_Alignas(N) T x;` (a request that x be aligned at least to N bytes). C23 retained these; the C++ spellings `alignof` and `alignas` are also available via `&#x3C;stdalign.h>` for C compatibility:


```
#include &#x3C;stdalign.h>

alignas(64) uint64_t cache_line_aligned[8];   // aligned to 64 bytes
// equivalent: _Alignas(64) uint64_t cache_line_aligned[8];
```


Why would you ever request stronger alignment than the type needs? Two reasons:


1. *Cache-line alignment for performance.* On most x86-64 CPUs, the L1 cache line is 64 bytes. Aligning a hot data structure to a cache line avoids *false sharing*, where two threads write to different fields that share a cache line, causing the cache coherency protocol to bounce the line between cores. Chapter 17 develops this in depth.
2. *SIMD requirements.* The x86 SSE family expects 16-byte alignment for `_mm_load_ps`. AVX-512 wants 64-byte alignment. The non-aligned load instructions exist (`_mm_loadu_ps`) but were historically slower; on modern microarchitectures the gap has narrowed.


The reverse — requesting *weaker* alignment than the type's natural alignment — is not supported in standard C and is essentially never what you want.


## 2.5 Struct Layout and Padding


When you declare a struct, the compiler lays out its fields in source order, but inserts *padding* to keep each field aligned.


Consider:


```
struct Bad {
    char  c;       // 1 byte, alignment 1
    int   i;       // 4 bytes, alignment 4
    char  c2;      // 1 byte, alignment 1
};

struct Good {
    int   i;       // 4 bytes, alignment 4
    char  c;       // 1 byte, alignment 1
    char  c2;      // 1 byte, alignment 1
};
```


What is `sizeof(struct Bad)`? Naively you might say 6 (1 + 4 + 1). The compiler says 12, on most platforms. Here is why:


```
struct Bad layout (12 bytes total on most 64-bit systems):
  offset 0:  c          (1 byte)
  offset 1:  padding    (3 bytes — to align the next int to offset 4)
  offset 4:  i          (4 bytes)
  offset 8:  c2         (1 byte)
  offset 9:  padding    (3 bytes — to make the total size a multiple of int's alignment)
```


The final padding (offset 9-11) is necessary because if you make an *array* of `struct Bad`, each element must start at an aligned address. Since the struct contains an `int`, each array element must start at a 4-byte-aligned offset, so the size must be a multiple of 4.


```
struct Good layout (8 bytes total on most 64-bit systems):
  offset 0:  i          (4 bytes)
  offset 4:  c          (1 byte)
  offset 5:  c2         (1 byte)
  offset 6:  padding    (2 bytes — total must be multiple of 4)
```


The difference: 12 bytes vs 8 bytes. On a struct used in a hot data structure, this 33% size difference matters. The general rule is: *order struct fields from largest alignment to smallest alignment*. The compiler does not reorder fields for you (this would break ABI and the address-of-field guarantee), so the programmer must pick the order.


### Definition: Padding


*Padding* is the unused bytes a compiler inserts inside a struct (between fields) or after the last field (to round up the total size) to keep all fields properly aligned. Padding bytes have indeterminate values; reading them is undefined behavior in some cases (uninitialized read), though the standard allows reading any object as bytes through `char *`. The safe rule is: do not assume anything about the contents of padding bytes.


In plain language: structs are not just the sum of their fields. They are the sum of their fields plus the gaps the compiler inserts to keep everything aligned.


### The `offsetof` macro


You can query the layout of a struct with `offsetof(struct Foo, field_name)` from `&#x3C;stddef.h>`:


```
#include &#x3C;stddef.h>
#include &#x3C;stdio.h>

struct Bad {
    char c;
    int  i;
    char c2;
};

int main(void) {
    printf("sizeof(struct Bad) = %zu\n", sizeof(struct Bad));   // 12
    printf("offsetof(c)  = %zu\n", offsetof(struct Bad, c));    // 0
    printf("offsetof(i)  = %zu\n", offsetof(struct Bad, i));    // 4
    printf("offsetof(c2) = %zu\n", offsetof(struct Bad, c2));   // 8
    return 0;
}
```


`offsetof` is invaluable for serialization code, binary file formats, and writing kernel-style code that uses the `container_of` macro (which we will meet in Chapter 23 when reading the Linux kernel).


### Common Misconception: "The compiler will reorder my struct fields to minimize padding"


The C compiler will *not* reorder struct fields. The struct field order is part of the ABI: the address of any field must be derivable as `(char *)struct_ptr + offsetof(StructType, field)`, and this address must be stable across compilations. If the compiler could reorder, this stability would not hold.


Rust, by contrast, *does* reorder struct fields by default to minimize padding (you can opt out with `#[repr(C)]`). This is one of the small ways in which Rust trades ABI stability for layout efficiency. C trades the other way.


The practical consequence: in C, you must order fields by hand if you care about struct size. Some IDEs and code-formatters can suggest reorderings, but the compiler will not do it.


### `#pragma pack` and packed structs


You can ask the compiler to omit padding entirely with `#pragma pack(1)` or the GCC/clang attribute `__attribute__((packed))`:


```
struct __attribute__((packed)) PackedHeader {
    uint8_t  version;
    uint32_t length;
    uint16_t flags;
};
// sizeof(struct PackedHeader) == 7 (1 + 4 + 2, no padding)
```


This forces 1-byte alignment for the whole struct, so fields can land at any byte address. The cost: accessing fields on systems that require alignment (older ARM, some embedded) becomes either slow (kernel emulates) or trapping (SIGBUS).


The use case for packed structs is binary file formats and on-the-wire network protocols, where the layout must match a fixed external specification. In those cases, packed structs are correct *and* you must be careful to never take the address of an interior field as a pointer that some other code expects to be aligned. Pass values, not pointers.


In modern style, the safer alternative to packed structs for binary I/O is to use `memcpy` to extract aligned values from a `uint8_t` buffer:


```
struct ParsedHeader {
    uint8_t  version;
    uint32_t length;
    uint16_t flags;
};

struct ParsedHeader parse(const uint8_t *buf) {
    struct ParsedHeader h;
    memcpy(&#x26;h.version, buf + 0, sizeof h.version);
    memcpy(&#x26;h.length,  buf + 1, sizeof h.length);   // unaligned source OK with memcpy
    memcpy(&#x26;h.flags,   buf + 5, sizeof h.flags);
    return h;
}
```


The result is a normally-aligned `struct ParsedHeader` in memory, parsed from a tightly-packed wire format. The compiler will turn the `memcpy` calls into the appropriate unaligned-load instructions where supported.


## 2.6 sizeof, _Alignof, and the Sizes of Things


Two operators give you the layout information:


- `sizeof T` or `sizeof(expression)`: the size in bytes.
- `_Alignof(T)` or `alignof(T)` (via `&#x3C;stdalign.h>`): the alignment requirement.


Both are *compile-time* operators in most cases, evaluated by the compiler rather than at runtime. For variable-length arrays (a C99 feature retained in C23), `sizeof` on a VLA is evaluated at runtime; for everything else, it's a constant the compiler bakes into the executable.


The type of `sizeof`'s result is `size_t` (unsigned, large enough to hold the size of any object).


```
sizeof(int)             // typically 4 on 64-bit, but the standard allows 2
sizeof(int[10])         // typically 40
sizeof(struct Bad)      // 12 (from the example above)
sizeof(char *)          // 8 on 64-bit, 4 on 32-bit
```


A common idiom worth knowing: `sizeof *ptr` gives you the size of *what ptr points to*, which is useful in `malloc` calls:


```
int *array = malloc(n * sizeof *array);
//                       ^^^^^^^^^^^^
//                       NOT sizeof(int) — sizeof *array is more refactor-safe
//                       (if you later change int to int64_t, the malloc still works)
```


This idiom is one of the small disciplines that separates seasoned C from beginner C.


## 2.7 Pointer Arithmetic and Address Math


When you do arithmetic on a pointer, the arithmetic is *scaled by the size of the pointed-to type*:


```
int *p = some_array;     // points to some_array[0]
p = p + 1;               // now points to some_array[1]
                         // the address increased by sizeof(int) bytes, not 1
```


This scaling is the source of much confusion when programmers first encounter C from a language without explicit pointers. The mental model: a pointer "knows" what type it points to, and arithmetic on the pointer is in units of that type. `p + 1` means "the next object of the pointed-to type."


The scaling is also why `char *` arithmetic is the only kind that is byte-granular: `sizeof(char) == 1`, so `(char *)p + 1` adds exactly 1 byte to the address. This is the canonical way to do raw byte address arithmetic, and one reason `char *` is the universal aliasing exception.


### Pointer arithmetic and provenance


Modern C compilers track *provenance*: the lineage of a pointer back to the allocation that created it. Pointer arithmetic that goes outside the allocation (with the limited exception of "one past the end") is undefined behavior, even if it doesn't dereference. The compiler can use provenance to optimize aggressively.


```
int arr[10];
int *p = arr;
int *q = p + 10;     // legal: one past the end is allowed for comparison
int *r = p + 11;     // undefined behavior, even without dereferencing
```


We will pick up provenance in detail in Chapter 6 (pointers and arrays) and Chapter 8 (memory model). For this chapter, hold the picture: pointers are not bare addresses; they are *addresses with a type*, and the compiler tracks their lineage to the allocation that created them.


## 2.8 Putting It Together: A Worked Example


Marek inherits an old Postgres internal struct that looks like this, in a header from 1997:


```
struct OldRow {
    char        flags;        /* row flags */
    int         id;           /* row ID */
    double      value;        /* numeric value */
    short       year;         /* year of insertion */
    char        category;     /* category code */
    long long   timestamp;    /* nanoseconds since epoch */
};
```


A junior asks Marek: "Can we shrink this struct to save memory?" Marek pulls out `offsetof` and computes the layout on the team's x86-64 Linux build:


```
offset 0:  flags       (1 byte)
offset 1:  padding     (3 bytes, to align id to offset 4)
offset 4:  id          (4 bytes)
offset 8:  value       (8 bytes)
offset 16: year        (2 bytes, short needs 2-byte alignment)
offset 18: category    (1 byte)
offset 19: padding     (5 bytes, to align timestamp to offset 24)
offset 24: timestamp   (8 bytes)
offset 32: end

sizeof(struct OldRow) = 32 bytes
```


Of the 32 bytes, 8 are padding (offsets 1-3 and 19-23). Marek shows the junior a reordered version:


```
struct NewRow {
    double      value;        /* 8 bytes, alignment 8 */
    long long   timestamp;    /* 8 bytes, alignment 8 */
    int         id;           /* 4 bytes, alignment 4 */
    short       year;         /* 2 bytes, alignment 2 */
    char        flags;        /* 1 byte */
    char        category;     /* 1 byte */
};

offset 0:  value      (8 bytes)
offset 8:  timestamp  (8 bytes)
offset 16: id         (4 bytes)
offset 20: year       (2 bytes)
offset 22: flags      (1 byte)
offset 23: category   (1 byte)

sizeof(struct NewRow) = 24 bytes
```


Reordering saves 8 bytes per row. On a table with 100 million rows, that is 800 MB of memory not consumed by padding. Worth it.


Marek warns the junior of one thing: this is an *internal* struct, used only inside the Postgres backend. If `struct OldRow` were part of a public API or an on-disk format, reordering would be a breaking change. Always check the field-order contract before touching struct layout.


### Sanitizer Check


Compile both versions with:


```
clang -std=c23 -Wall -Wextra -Werror -O2 -fsanitize=address,undefined main.c
```


Both versions compile clean. Both run clean under ASan + UBSan. The performance test (a loop summing `id` across a million rows) shows the reordered version is slightly faster, primarily because it fits more rows per cache line: 24 bytes per row means 2.66 rows per 64-byte cache line, versus 2 rows per cache line for 32 bytes. The cache hit rate improves accordingly.


### Common Misconception: "Padding bytes contain zero"


The C standard does not promise anything about the contents of padding bytes. After:


```
struct Bad b;
b.c = 'x';
b.i = 42;
b.c2 = 'y';
```


The padding bytes at offsets 1-3 and 9-11 contain *indeterminate* values. They may be zero (especially if the struct is in `.bss`), or they may be whatever was on the stack last (especially for stack-allocated locals). If you `memcmp(&#x26;b1, &#x26;b2, sizeof b1)` to compare two structs, the comparison might fail because the padding bytes differ, even though all the named fields are equal.


The correct way to compare structs is field by field, or to `memset(&#x26;b, 0, sizeof b)` before populating the fields (which zeroes the padding) and then `memcmp` works reliably. The `memset`-then-populate pattern is one of the small disciplines for serialization-safe code in C.


## 2.X Exercises


### Concept Check


**Q1.** On a typical 64-bit Linux or macOS system, what are the values of `sizeof(int)`, `sizeof(long)`, `sizeof(long long)`, and `sizeof(void *)`? On 64-bit Windows, which of these differs from the Linux/macOS values, and why?


Hint
The chapter has a table in §2.2. The Windows difference is one of the most-cited cross-platform gotchas in C.


**Answer:** On 64-bit Linux and macOS: `sizeof(int) == 4`, `sizeof(long) == 8`, `sizeof(long long) == 8`, `sizeof(void *) == 8`.


On 64-bit Windows: `sizeof(int) == 4`, `sizeof(long) == 4` (this is the difference), `sizeof(long long) == 8`, `sizeof(void *) == 8`.


The reason: Linux/macOS use the LP64 data model (Long and Pointer are 64-bit), while Windows uses LLP64 (Long-Long and Pointer are 64-bit, but Long is still 32-bit). Microsoft chose LLP64 for source-compatibility with 32-bit Windows code, where a great deal of code assumed `sizeof(long) == 4` and `sizeof(long) == sizeof(int)`. Linux made the opposite call. The consequence: portable code that needs a 64-bit integer must use `int64_t` or `long long`, never `long`.


**Q2.** Predict the value of `sizeof(struct S)` for the following struct on a 64-bit Linux/macOS system. Show your layout reasoning.


```
struct S {
    char   a;
    double b;
    int    c;
    char   d;
};
```


**Answer:**


```
offset 0:   a       (1 byte)
offset 1:   padding (7 bytes, to align b to offset 8)
offset 8:   b       (8 bytes)
offset 16:  c       (4 bytes)
offset 20:  d       (1 byte)
offset 21:  padding (3 bytes, total must be multiple of 8, the largest alignment in the struct)

sizeof(struct S) = 24 bytes
```


The naive total (1 + 8 + 4 + 1 = 14) is far from the actual size because of two padding regions: 7 bytes before `b` to align it to 8, and 3 bytes after `d` to make the total 24. The struct's alignment is 8 (the alignment of `double`), so the total size must be a multiple of 8.


A reordered version (`double b; int c; char a; char d;`) takes only 16 bytes.


**Q3.** A buffer contains four bytes: `0x78 0x56 0x34 0x12`. You cast `(uint32_t *)buffer` and read the value. What value do you read on a little-endian machine? On a big-endian machine?


**Answer:** On a little-endian machine, the bytes are interpreted in low-to-high order: least significant byte at offset 0 (`0x78`), most significant byte at offset 3 (`0x12`). The value is `0x12345678`. On a big-endian machine, the bytes are interpreted in high-to-low order: most significant byte at offset 0 (`0x78`), least significant byte at offset 3 (`0x12`). The value is `0x78563412`.


This is exactly why endianness-sensitive code uses `htonl`/`ntohl` or explicit byte-by-byte serialization rather than casting pointers.


(One subtlety: the cast itself is a potential strict-aliasing issue if `buffer` is declared as something other than `unsigned char *` or `char *`. In practice for parsing a `uint8_t buffer[]`, the safer pattern is `memcpy(&#x26;value, buffer, sizeof value);` which the compiler turns into the same code without the UB risk.)


**Q4.** What is the alignment of `struct Foo { char a; double b; int c; }` on a typical 64-bit system, and why?


**Answer:** The alignment of a struct is the maximum alignment of any of its fields. `char` is 1, `double` is 8, `int` is 4. The maximum is 8. So `_Alignof(struct Foo) == 8`. Any object of type `struct Foo` must be at an address divisible by 8. This is why the compiler pads the struct's total size to a multiple of 8.


### Application Problems


**Q1.** Write a portable function `uint32_t read_u32_le(const uint8_t *buf)` that reads four bytes from `buf` and interprets them as a little-endian unsigned 32-bit integer, regardless of the host's endianness. The function must not invoke undefined behavior under strict aliasing or alignment rules. Write a corresponding `read_u32_be` for big-endian.


Hint
Manual shifts on the individual bytes are endian-independent and never trigger strict-aliasing or alignment problems.


**Answer:**


```
#include &#x3C;stdint.h>

uint32_t read_u32_le(const uint8_t *buf) {
    return ((uint32_t)buf[0])
         | ((uint32_t)buf[1] &#x3C;&#x3C; 8)
         | ((uint32_t)buf[2] &#x3C;&#x3C; 16)
         | ((uint32_t)buf[3] &#x3C;&#x3C; 24);
}

uint32_t read_u32_be(const uint8_t *buf) {
    return ((uint32_t)buf[0] &#x3C;&#x3C; 24)
         | ((uint32_t)buf[1] &#x3C;&#x3C; 16)
         | ((uint32_t)buf[2] &#x3C;&#x3C; 8)
         | ((uint32_t)buf[3]);
}
```


Why this is the right answer: the function operates on individual `uint8_t` values and shifts them into a `uint32_t`. There is no pointer cast, no alignment issue (every access is to a single byte), and no endianness dependency (the shifts explicitly say which byte goes where). The compiler on x86-64 with `-O2` will recognize the pattern and emit a single load instruction with a byte-swap as needed, so the abstraction has no runtime cost.


Compare to the "obviously fast" `*(uint32_t *)buf` cast, which has alignment problems (if `buf` is not 4-byte-aligned), strict-aliasing problems (if `buf` is a `uint8_t *` rather than `char *`), and endianness problems (the result depends on the host). The manual-shifts version has none of these issues and compiles to the same machine code on modern toolchains.


**Q2.** Sigrid is writing firmware for a 32-bit MCU under MISRA C. She inherits the following struct that describes a CAN bus message:


```
struct CanMessage {
    uint32_t    id;             /* 11- or 29-bit identifier */
    uint8_t     dlc;            /* data length code, 0-8 */
    uint8_t     data[8];        /* up to 8 data bytes */
    uint64_t    timestamp_us;   /* microseconds since boot */
};
```


The MCU has 16 KB of RAM. The firmware maintains a ring buffer of 256 `struct CanMessage` entries. Compute `sizeof(struct CanMessage)` on a typical 32-bit ARM toolchain (where `_Alignof(uint64_t) == 8`), and propose a reordering that reduces the size without changing the field set. How much RAM does the 256-entry buffer save?


**Answer:**


Original layout:


```
offset 0:   id            (4 bytes, align 4)
offset 4:   dlc           (1 byte,  align 1)
offset 5:   data[0..7]    (8 bytes, align 1)
offset 13:  padding       (3 bytes — to align timestamp_us to offset 16)
offset 16:  timestamp_us  (8 bytes, align 8)
offset 24:  end

sizeof(struct CanMessage) = 24 bytes
```


Reordering by alignment (largest first):


```
struct CanMessage {
    uint64_t    timestamp_us;   /* 8 bytes, align 8 */
    uint32_t    id;             /* 4 bytes, align 4 */
    uint8_t     dlc;            /* 1 byte */
    uint8_t     data[8];        /* 8 bytes, align 1 */
    /* implicit padding 3 bytes to keep total at multiple of 8 */
};

offset 0:   timestamp_us  (8 bytes)
offset 8:   id            (4 bytes)
offset 12:  dlc           (1 byte)
offset 13:  data[0..7]    (8 bytes)
offset 21:  padding       (3 bytes — to align next struct in array to offset 24)
offset 24:  end

sizeof(struct CanMessage) = 24 bytes
```


The reordering saves nothing here, because the struct's natural alignment is 8 (for `uint64_t`) and the trailing padding is forced. The total size remains 24 bytes either way.


What *would* save bytes? If Sigrid can change `timestamp_us` to `uint32_t` (resetting the boot time more often, or using a 32-bit microsecond counter that overflows every ~71 minutes), the struct becomes:


```
struct CanMessage {
    uint32_t    id;             /* 4 bytes */
    uint32_t    timestamp_us;   /* 4 bytes */
    uint8_t     dlc;            /* 1 byte */
    uint8_t     data[8];        /* 8 bytes */
    /* padding 3 bytes — total must be multiple of 4 */
};
// sizeof = 20 bytes
```


256 entries × (24 - 20) = 1024 bytes = 1 KB saved. On a 16 KB RAM budget, 1 KB is 6%. Worth considering if the timestamp range can be reduced.


A MISRA constraint Sigrid must consider: MISRA C 2012 Rule 8.5 (and several others) discourage implicit struct padding because it makes serialization formats fragile. Sigrid would document the layout explicitly, perhaps with static assertions:


```
_Static_assert(sizeof(struct CanMessage) == 20, "CanMessage size unexpected");
_Static_assert(offsetof(struct CanMessage, id) == 0, "id offset wrong");
_Static_assert(offsetof(struct CanMessage, data) == 9, "data offset wrong");
```


The static assertions catch any compiler-or-platform difference at compile time.


**Q3.** Tomás writes an inference-kernel C function that processes a buffer of `float`s representing a neural-network activation tensor. He casts the buffer to `__m256 *` (the 8-float AVX SIMD type, alignment 32) for vectorized processing. Under what circumstances will this cast invoke undefined behavior or run incorrectly, and what is the safer pattern?


**Answer:** The cast invokes undefined behavior if the buffer is not aligned to 32 bytes. If `Tomás` allocates with `malloc(n * sizeof(float))`, the allocator guarantees alignment for `max_align_t` (typically 16 bytes on x86-64, sometimes 8 on 32-bit systems), but does not guarantee 32-byte alignment. On x86-64 with AVX, the misaligned load instruction `vmovups` works correctly (no trap), so the program may run for years without symptom. But the C standard does not promise this, and the compiler is allowed to assume the cast pointer is aligned for `__m256`.


The bigger issue is strict aliasing: casting a `float *` to `__m256 *` *and accessing through that pointer* is a strict-aliasing violation. The C standard says you may not access an object through an lvalue of an incompatible type. `__m256` and `float[8]` are not aliasing-compatible under the strict reading. In practice, clang's vector-intrinsics headers (`&#x3C;immintrin.h>`) include a magic type-attribute that allows aliasing through `__m256 *` specifically, so the cast usually works. But this is compiler-specific magic, not standard C.


The safer pattern is to use the explicit unaligned-load intrinsic:


```
#include &#x3C;immintrin.h>

void process(const float *buf, size_t n) {
    for (size_t i = 0; i + 8 &#x3C;= n; i += 8) {
        __m256 v = _mm256_loadu_ps(buf + i);  // unaligned-safe
        // ... process v ...
    }
}
```


`_mm256_loadu_ps` is the unaligned-load intrinsic. On modern x86-64 microarchitectures (Skylake and later), it is essentially the same speed as the aligned version when the pointer happens to be aligned, with no penalty when it isn't. The intrinsic also handles the strict-aliasing concern correctly inside the compiler's intrinsic machinery.


The further-safer pattern, when the loop is hot and 32-byte alignment is achievable, is to allocate aligned memory:


```
float *buf = aligned_alloc(32, n * sizeof *buf);
```


`aligned_alloc` (C11) returns memory aligned to the specified boundary, and then the aligned-load intrinsic `_mm256_load_ps` is safe. On older platforms without `aligned_alloc`, use `posix_memalign`.


### Think Deeper


**Q1.** The C standard exposes a machine model that is more concrete than most high-level languages (Python, JavaScript) and more abstract than assembly. The standard commits to bytes, addresses, alignment, and struct layout, but does not commit to specific endianness, specific integer widths beyond minimums, or specific allocation strategies. Speculate on why the standard committee chose this particular point on the abstract-to-concrete spectrum. What are the trade-offs of committing to less (more abstract) versus committing to more (more concrete)?


**Discussion:** Several reasonable lines of analysis.


*The committed parts.* The committee committed to what it had to commit to in order for C programs to be *meaningfully portable*: bytes have addresses, structs have a defined layout, integer arithmetic has defined rules. Without these commitments, every C program would have to be rewritten for every target machine, and the entire systems-programming use case for C would be impossible.


*The uncommitted parts.* The committee did *not* commit to endianness, integer widths, or allocation strategies because these vary genuinely between platforms. A 16-bit microcontroller has 16-bit `int`s and cannot have 32-bit `int`s without performance loss. A big-endian POWER system cannot pretend to be little-endian without performance loss. The committee's compromise was: define an abstract machine that real machines can implement efficiently, and let implementations specialize where the choice is genuinely platform-dependent.


*The cost of committing to less.* If the standard had not committed to alignment, every struct access would have to handle unaligned cases, which would be slow on machines where the hardware enforces alignment. If the standard had not committed to byte-addressability, the language could not have pointers in any useful sense. So the committed parts are necessary.


*The cost of committing to more.* If the standard had committed to little-endian, big-endian POWER, SPARC, and historical IBM systems would have required emulation. If the standard had committed to 32-bit `int`s, 16-bit MCUs would have required emulation. The committee chose to be permissive in the places where real-world platforms differed, and to demand portability *only* through the abstract machine.


*The downside of the committee's choice.* The abstract machine is sufficiently abstract that modern compilers exploit it for optimization in ways that surprise C programmers who think in terms of concrete machines. The "the compiler is allowed to assume my pointer is aligned" rule is a consequence of the abstract machine, and it bites programmers who think they are writing portable assembler.


A composite answer: the standard's point on the spectrum is roughly right for its purposes — concrete enough to enable portability, abstract enough to allow efficient implementation across wildly different hardware. The cost is that the gap between the abstract machine and any specific concrete machine is the territory where modern optimizers (and UB) live, and where programmers must learn to think.


**Q2.** Padding is "free" in the sense that the compiler inserts it automatically, but it is "costly" in the sense that it consumes memory. On modern x86-64, 8 bytes of padding per struct in a 1-million-entry table is 8 MB. Is that cost large or small? Make an argument that 8 MB is *too little to worry about* in 2026, and a counter-argument that 8 MB is *worth optimizing*. Then state when the second argument wins.


**Discussion:**


*The "too little" argument.* In 2026, a typical server has 64 GB of RAM. A typical laptop has 16 GB. 8 MB is 0.05% of laptop RAM and 0.01% of server RAM. Modern allocators are good at handling fragmentation. Modern CPUs have caches measured in megabytes. For an application that uses 8 MB of data, the cache will absorb it. The engineering time to reorder a struct is non-trivial; the engineering time to verify the reordering doesn't break ABI is non-trivial; and the engineering time to maintain the reordered struct across years of evolution is non-trivial. For most applications, the right answer is to write structs in source-readable order (related fields together) and accept the padding.


*The "worth optimizing" argument.* In some applications, struct size *does* matter. Examples:


1. *Hot data structures with billions of instances.* A telemetry pipeline ingesting a billion events per day at 24 bytes each is 24 GB/day; at 20 bytes each is 20 GB/day. The 4-byte reduction is real money in storage and bandwidth.
2. *Cache-line-sensitive code.* If a struct is 56 bytes and almost fits in a cache line, reducing it to 48 bytes makes 2 structs fit per cache line, doubling the effective L1 cache capacity for that data.
3. *Memory-constrained embedded.* Sigrid's CAN message example: 1 KB savings on a 16 KB RAM budget is 6%, which is significant.
4. *Cold-storage-to-RAM efficiency.* Reading a database table from disk at smaller row size means fewer disk I/O operations.


*When the second argument wins.* When the struct is replicated many times (millions or billions), when the struct is on a hot path (the cache cares about size), or when the platform is memory-constrained (embedded). Outside those conditions, the first argument generally wins.


A composite answer: padding is "too little to worry about" for prototype code, application configuration, and most user-facing structs. Padding is "worth optimizing" for hot, replicated data structures — and the seasoned C programmer learns to recognize which structs fall in which category. The skill is *judging*, not *always optimizing* or *never optimizing*.


## Chapter Summary


This chapter built the machine-model picture you need for the rest of Part I. We established that:


- A *byte* is the smallest unit of addressable memory, at least 8 bits (in practice exactly 8 in 2026).
- A *word* is the CPU's preferred operand size, distinct from C's integer types — use `&#x3C;stdint.h>` fixed-width types when width matters.
- *Endianness* is the convention for byte order in multi-byte values; little-endian dominates in 2026, but network code must respect both.
- *Alignment* is the address-divisibility requirement of each type, enforced by the C standard at the abstract-machine level even when the hardware would tolerate misalignment.
- *Struct padding* is the bytes the compiler inserts between and after fields to maintain alignment. The compiler does not reorder fields; the programmer must.
- *Pointer arithmetic* is scaled by the size of the pointed-to type, and pointers carry *provenance* — the compiler tracks their lineage to the allocation that created them.


These facts will recur. In Chapter 3, we will see how the abstract machine's commitments combine with the *as-if rule* to give the optimizer enormous power, and we will see why UB is a knowledge domain rather than a footnote. In Chapter 4, we will pick up integer types in earnest — the integer-promotion rules, signed-vs-unsigned, fixed-width types, and the LLM's two favorite traps (Lies #3 and #4) in this territory. In Chapter 6, pointer arithmetic and provenance return as a chapter of their own, with Marek's voice on the temporal-cultural strata of pointer style across thirty years.


The picture you should hold at the end of this chapter: a C program is a sequence of bytes in memory, addressed in units of `sizeof(T)`, aligned at `_Alignof(T)`-byte boundaries, laid out in source-declared order with compiler-inserted padding. The compiler's job is to map your typed program onto these bytes consistent with the abstract-machine rules; the optimizer's job is to do so as efficiently as possible. The next chapter is where we see how aggressive the optimizer is allowed to be.


---


*Next chapter: Reading C Like a Compiler — Undefined Behavior, the As-If Rule, and the Optimizer's Power.*

© Socratopia — socratopia.app← PreviousWhat C Is, and Why It's Still the Bottom Turtle in 2026Next →Reading C Like a Compiler — Undefined Behavior, the As-If Rule, and the Optimizer's Power•*Marek's 1997 Postgres struct shrinks by half if you just reorder fields — want to walk through the sizeof math together? Next chapter opens the as-if rule and just how aggressive the optimizer is allowed to be.

Download FreeSocratopia · No reading required · No language barrier