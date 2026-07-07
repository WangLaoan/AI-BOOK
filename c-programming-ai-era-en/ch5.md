# Chapter 5: Floating Point and What C Does with IEEE 754


A junior on Tomás's team asked the LLM to write a function that checks whether a floating-point variable holds a "not a number" value. The LLM produced:


```
#include &#x3C;math.h>
int is_nan(double x) {
    return x != x;
}
```


The function is clever. By the IEEE 754 specification, NaN is the only value that compares not-equal to itself. So `x != x` is true if and only if `x` is NaN. The function is correct, three lines long, and idiomatic in the C community since the 1980s.


Tomás reads it and asks his junior: under what compile flags does this function break? The junior does not know. Tomás opens the build configuration and finds `-ffast-math` in the inference-kernel build. Under `-ffast-math`, the compiler is allowed to assume no NaNs, so the optimizer rewrites `x != x` to `false`. The function returns 0 for every input. The bug surfaces three weeks later when an upstream tensor produces a NaN that propagates silently because the check is dead.


This chapter is about the floating-point world: IEEE 754, what C commits to and what it does not, where `-ffast-math` opts out of correctness, and why floating point hides in the corners of code in ways integer math does not.


## 5.1 What IEEE 754 Gives You


Almost every CPU you will write C for in 2026 implements IEEE 754 floating point. The C types `float`, `double`, and (sometimes) `long double` map to IEEE 754 binary32, binary64, and one of binary80 / binary128 / binary64-again-depending-on-the-platform, respectively.


The standard layout of `double` (binary64):


```
bit 63:    sign (1 bit)
bits 62-52: exponent (11 bits, biased by 1023)
bits 51-0:  significand / mantissa (52 bits, with an implicit leading 1)
```


The standard values:


- **Normal**: exponent range 1 through 2046. The value is `(-1)^sign × 1.significand × 2^(exponent - 1023)`.
- **Subnormal** (denormal): exponent == 0, significand != 0. The value is `(-1)^sign × 0.significand × 2^-1022`. Used for values too small to be represented as normal.
- **Zero**: exponent == 0, significand == 0. Both `+0.0` and `-0.0` exist.
- **Infinity**: exponent == 2047 (all-ones), significand == 0. `+inf` and `-inf`.
- **NaN**: exponent == 2047, significand != 0. Many distinct NaN bit patterns exist.


This bit layout matters for serialization, network protocols (yes, financial protocols send floats), and the rare moments you need to inspect the bits. The safe way is `memcpy`:


```
uint64_t bits;
memcpy(&#x26;bits, &#x26;dbl, sizeof bits);
```


This avoids strict-aliasing UB (the Lie #1 trap from Chapter 3). Never cast `(uint64_t *)&#x26;dbl`.


## 5.2 Signed Zero and Why It Is Real


IEEE 754 defines both `+0.0` and `-0.0` as distinct bit patterns. They compare equal under `==` but are not interchangeable.


```
double a = 1.0 / 0.0;       // +inf
double b = 1.0 / -0.0;      // -inf
```


Dividing by `+0.0` yields `+inf`; dividing by `-0.0` yields `-inf`. Functions like `atan2` and `copysign` give different results for the two zeros. Real-world: a function computing a complex-number argument or a coordinate-system angle may depend on signed zero. The fix is awareness, not avoidance.


The IEEE 754 default behavior is to *not* signal division by zero — division by zero is well-defined and produces `±inf`. C inherits this. `1.0 / 0.0` is not UB in C; it is `+inf`. (Integer division by zero, however, *is* UB. The contrast matters.)


## 5.3 NaN and Its Propagation


NaN is the IEEE 754 result of operations that have no mathematically defined real-number answer: `0.0 / 0.0`, `sqrt(-1.0)`, `inf - inf`, `log(-1.0)`.


NaN has two important properties:


1. **NaN propagates.** Any arithmetic operation with NaN as input produces NaN. `NaN + 1.0 == NaN`. `NaN * 0.0 == NaN`. (Yes, even `NaN * 0.0` is NaN; the "anything times zero is zero" rule does not apply to NaN.)
2. **NaN compares unequal to itself.** `x != x` is true exactly when `x` is NaN. All other comparisons with NaN return false: `NaN &#x3C; 1.0` is false, `NaN > 1.0` is false, `NaN == NaN` is false.


The `isnan(x)` macro from `&#x3C;math.h>` is the standard, recommended way to test for NaN. It compiles to a bit-pattern check (faster) and works even under `-ffast-math` if the compiler implements it correctly:


```
#include &#x3C;math.h>

if (isnan(x)) {
    /* handle NaN */
}
```


The `x != x` trick is a CS-folklore idiom that predates `isnan` being widely available. In 2026, prefer `isnan`. The folklore idiom dies under `-ffast-math`; `isnan` is meant to survive.


There is more than one NaN. IEEE 754 distinguishes *quiet NaN* (qNaN, the default) from *signaling NaN* (sNaN, which is meant to trigger a hardware exception when operated on). C's `NAN` macro is a qNaN. sNaN behavior is platform-specific and rarely used outside specialized numerical software.


## 5.4 The Excess-Precision Trap


The C standard allows the implementation to evaluate floating-point expressions with *greater* precision than the operand types require. This is called *excess precision*, and is controlled by the macro `FLT_EVAL_METHOD`:


- `FLT_EVAL_METHOD == 0`: `float` arithmetic in `float`, `double` arithmetic in `double`.
- `FLT_EVAL_METHOD == 1`: all `float` arithmetic in `double`, all `double` arithmetic in `double`.
- `FLT_EVAL_METHOD == 2`: all arithmetic in `long double`.


x87 floating point on 32-bit x86 used `FLT_EVAL_METHOD == 2` historically: every `double` was secretly an 80-bit `long double` in the FPU register, narrowed to 64 bits only on store. This produced surprising results: a computation `a*b + c*d` could give different answers depending on whether the compiler spilled intermediate values to memory.


```
double a = 1.0 / 3.0;
double b = a * 3.0;
if (b == 1.0) {
    printf("equal\n");
} else {
    printf("not equal: %.20f\n", b);
}
```


Under `FLT_EVAL_METHOD == 0`, this prints "not equal." Under `FLT_EVAL_METHOD == 2` with the right register allocation, it can print "equal" (because the multiplication happened in 80-bit precision and the rounding error vanished).


In 2026, almost all x86-64 code uses SSE2 floating point, which is exactly 32-bit or 64-bit. `FLT_EVAL_METHOD == 0` on Linux, macOS, and modern Windows toolchains. The 32-bit x87 era is mostly a memory. But if you target 32-bit x86 or an old embedded toolchain, the trap is still live.


The defensive idiom: assume your intermediate values may have more precision than the type suggests, and write code that works either way. The most common breakage is "I computed `a + b - a` and got a non-zero result when `a` and `b` are large" — true under any precision, but the *magnitude* of the residual depends on the evaluation precision.


## 5.5 The Rounding Modes and `&#x3C;fenv.h>`


IEEE 754 defines five rounding modes:


1. **Round to nearest, ties to even** (the IEEE 754 default; called *banker's rounding*).
2. **Round to nearest, ties away from zero** (the "school" rounding).
3. **Round toward zero** (truncation).
4. **Round toward positive infinity** (ceiling).
5. **Round toward negative infinity** (floor).


C's `&#x3C;fenv.h>` exposes the current rounding mode through `fegetround()` and `fesetround()`:


```
#include &#x3C;fenv.h>

int saved = fegetround();
fesetround(FE_TOWARDZERO);
/* arithmetic in truncate mode */
fesetround(saved);
```


The compiler must respect `&#x3C;fenv.h>` only if the program declares `#pragma STDC FENV_ACCESS ON`. Without the pragma, the compiler is free to assume the default rounding mode and to constant-fold expressions accordingly. Few compilers implement the pragma reliably; in practice, the `&#x3C;fenv.h>` access pattern is "set the mode in setup code, then do the work, with both code blocks separated by a function call boundary the compiler will not optimize across."


## 5.6 `-ffast-math` and Its Brothers


The `-ffast-math` compiler flag (clang and GCC) is the single largest opt-out of floating-point correctness in modern compilers. It is a shortcut for several flags, each of which relaxes a different part of the IEEE 754 contract:


- `-fno-honor-infinities`: assume no `inf` or `-inf` in computations.
- `-fno-honor-nans`: assume no NaN in computations. (This is what kills `x != x`.)
- `-fno-signed-zeros`: assume `+0.0` and `-0.0` are interchangeable.
- `-freciprocal-math`: rewrite `a / b` as `a * (1/b)` (which is faster but less accurate).
- `-fassociative-math`: assume `(a + b) + c == a + (b + c)` (which is *not true* in IEEE 754).
- `-ffinite-math-only`: assume all values are finite.


Each of these is a separate UB-style license. Under `-ffast-math`, the compiler may rewrite floating-point code in ways that are wildly wrong if any of the disabled cases actually occur in practice. The opening example of this chapter — `x != x` rewritten to `false` — is one such case.


The 2026 cultural reaction:


- **For machine learning kernels** (Tomás's domain), `-ffast-math` is sometimes acceptable: the loss of precision in associative reordering of a sum is tolerated, and NaN propagation is checked at higher layers. *But the flag must be opt-in at the build level*, and the team must understand the consequences.
- **For scientific code**, `-ffast-math` is dangerous. The order of operations matters; NaNs may be valid signals; signed zeros may be meaningful. Most scientific projects do not use the flag.
- **For everyday application code**, `-ffast-math` is almost never appropriate. The performance gains are small relative to the correctness risks.


The lesson: `-ffast-math` is not a "make it faster" knob. It is "I am taking responsibility for floating-point semantics that my code does not depend on." Use only when you have actually verified you do not depend on them.


### Common Misconception: "Floating point is always slightly inaccurate, so a little more imprecision from `-ffast-math` doesn't matter"


The phrasing "always slightly inaccurate" is what makes this misconception sticky. IEEE 754 arithmetic is *exact* under its own rules: every operation has a unique well-defined result. The "inaccuracy" is that the IEEE 754 result is the nearest representable value to the true mathematical answer, with bounded rounding error.


`-ffast-math` does not add "a little more imprecision." It changes the *rules* by which results are computed, and the new rules may produce results that differ from IEEE 754 by *arbitrarily large* amounts in degenerate cases. The "small constant rounding error" frame breaks: `-ffast-math` can rewrite `x - x` as `0.0` for all `x`, including `x == NaN`, where IEEE 754 says the answer is NaN. That is not "a little more imprecision"; it is a different answer.


The defense is to understand the flag, not to wave away the difference.


## 5.7 Comparing Floats — The Epsilon Question


Code like this is everywhere:


```
if (a == b) { ... }    /* comparing two double values */
```


Sometimes correct, sometimes a bug. The question: when is exact equality the right test, and when do you need a tolerance?


*Exact equality is the right test when:*


- One of the values is a literal (`a == 0.0` to check for exact zero).
- The computation that produced the value is guaranteed to be bit-exact (a copy, an assignment, a function that returns a specific representable value).
- The semantics demand exact equality (e.g., "did the user request value 1.5 exactly?").


*Exact equality is wrong when:*


- The values resulted from arithmetic that has rounding error.
- The values came from different computation paths that should theoretically converge but may have accumulated different rounding.


For the wrong-case, the standard idiom is *relative tolerance*:


```
#include &#x3C;math.h>

bool approx_equal(double a, double b, double tol) {
    return fabs(a - b) &#x3C;= tol * fmax(fabs(a), fabs(b));
}
```


A typical `tol` for `double` is `1e-9` for tests that "should be equal" within a few rounding errors. Relative tolerance scales with the magnitude of the values. Absolute tolerance (`fabs(a - b) &#x3C;= 1e-9`) is wrong when `a` and `b` are large (because rounding error scales with magnitude).


A subtler test: if `a` or `b` could be exactly zero, the relative-tolerance formula breaks (zero magnitude with non-zero residual fails). Combined tolerance:


```
bool approx_equal(double a, double b, double rel_tol, double abs_tol) {
    return fabs(a - b) &#x3C;= fmax(abs_tol, rel_tol * fmax(fabs(a), fabs(b)));
}
```


The "epsilon trap" is using a fixed epsilon for all magnitudes. Beware of `EPSILON = 1e-9` constants in code; they are usually a sign that someone did not think carefully about scale.


## 5.8 Long Double — A Cautionary Note


`long double` is the C type for "the widest floating-point type the platform supports." On x86-64 Linux with GCC and clang, `long double` is 80-bit extended precision (the x87 type), wrapped in a 16-byte container with 6 bytes of padding. On x86-64 macOS, `long double` is 64-bit `double` (no extra precision). On many ARM platforms, `long double` is 64-bit. On a few platforms, `long double` is 128-bit quad precision.


Cross-platform code that uses `long double` for "extra precision" is making a fragile assumption: the precision is platform-dependent. The robust alternative for explicit-precision floating point is the C23 `_Float16`, `_Float32`, `_Float64`, `_Float128` types (when available), or library types like `__float128` (GCC/clang extension).


The pragmatic rule: avoid `long double` unless you have a specific reason. Use `double` for almost all floating point. Use library-provided extended precision (MPFR, Boost.Multiprecision) when you genuinely need more.


## 5.9 What Sigrid Does


In Beacon Avionics's flight-control codebase, floating point is used cautiously. MISRA C does not forbid floating point, but several safety-critical standards (DO-178C Level A) require either avoiding it or providing extensive coverage analysis for every floating-point operation. Sigrid's team:


- Uses `float` (binary32) where precision suffices and avoids `double` where it would mean more memory pressure.
- Forbids `-ffast-math`. The qualified toolchain disables it explicitly.
- Tests for NaN and infinity at the boundaries of each computation block, so propagated NaNs cannot silently corrupt downstream calculations.
- Uses fixed-point arithmetic instead of floating point where deterministic timing matters more than dynamic range (the qualified toolchain does not promise constant-time floating-point ops).


The fixed-point fallback is interesting: Sigrid sometimes uses `_BitInt(32)` with an implicit binary scale factor (e.g., "1 unit = 1/256 of a meter") to model physical quantities. The arithmetic is then exact integer arithmetic, with no NaN or infinity, and the cost is constant-time. This is a real engineering trade-off in safety-critical embedded.


## 5.X Exercises


### Concept Check


**Q1.** Why is `x != x` true exactly when `x` is NaN under IEEE 754?


**Answer:** IEEE 754 specifies that any comparison with NaN (except `!=`) returns false, and `!=` returns true. So `NaN == NaN` is false; `NaN != NaN` is true. For all finite values and infinities, `x == x` is true. The combined effect: `x != x` is true if and only if `x` is NaN. This is the classical "trick" test for NaN, though `isnan(x)` from `&#x3C;math.h>` is the modern recommended replacement (and survives under flags like `-ffast-math` that may rewrite `x != x` to `false`).


**Q2.** Name three things `-ffast-math` allows the compiler to do that violate IEEE 754.


**Answer:**


1. Assume no NaN values exist, allowing the compiler to rewrite NaN-detecting comparisons (`x != x`) as false.
2. Assume `+0.0` and `-0.0` are interchangeable, allowing the compiler to optimize away sign-of-zero-dependent code.
3. Reorder floating-point operations as if they were associative (e.g., rewrite `(a + b) + c` as `a + (b + c)`), which can change the result when rounding errors accumulate differently in each ordering.


**Q3.** Is `1.0 / 0.0` undefined behavior in C?


**Answer:** No, it is not undefined behavior. `1.0 / 0.0` produces `+inf` under IEEE 754, and C inherits this. The contrast with *integer* division by zero (which *is* UB) is one of the small but important asymmetries in C: integer divide-by-zero is fatal; floating divide-by-zero produces an infinity. The compiler does not assume floating divisions do not divide by zero, so the operation cannot be exploited as UB.


**Q4.** A team uses `double EPSILON = 1e-9;` and writes `if (fabs(a - b) &#x3C; EPSILON) { ... }` everywhere. Why is this a code smell?


**Answer:** Fixed-epsilon tolerance does not scale with the magnitude of the compared values. `1e-9` is reasonable for `a` and `b` near 1.0, but is much smaller than typical rounding error for `a` and `b` near `1e20`, and is much larger than rounding error for `a` and `b` near `1e-20`. The right test is usually relative tolerance, scaled by the magnitude of the operands: `fabs(a - b) &#x3C;= tol * fmax(fabs(a), fabs(b))`. A fixed-epsilon constant is a sign that the author did not think about the scale of the values they will be comparing.


### Application Problems


**Q1.** Tomás finds the following inference-kernel function in his llama.cpp-style codebase. He is asked to verify it under `-ffast-math` (which the build currently uses) and to fix any issues that `-ffast-math` exposes.


```
float layer_norm(const float *x, int n) {
    float sum = 0.0f;
    for (int i = 0; i &#x3C; n; i++) sum += x[i];
    float mean = sum / n;

    float ssq = 0.0f;
    for (int i = 0; i &#x3C; n; i++) {
        float d = x[i] - mean;
        ssq += d * d;
    }
    float var = ssq / n;
    return sqrtf(var + 1e-5f);
}
```


Identify what `-ffast-math` may break, propose a fix that preserves the performance benefit where possible while ensuring correctness.


Hint
Think about NaN propagation, associativity reordering, and what happens when `x` contains a NaN.


**Answer:** Several `-ffast-math` interactions:


*NaN propagation*: under `-ffast-math`, the compiler assumes no NaN values. If `x[i]` is NaN (which can happen in real ML inference, e.g., from a previous layer's overflow), the sums and the result are mathematically NaN, but the compiler may have rewritten code in ways that produce a non-NaN result. The bug surfaces as silent wrong-output rather than as an obvious NaN.


*Associativity reordering*: the sum loop is the prime target. The compiler will autovectorize and reorder the additions. For numerical stability, the order of summation matters when values vary widely in magnitude (the Kahan-summation trick exists for this reason). Under `-ffast-math`, the rewrite is allowed; under default flags, it is not. The performance benefit of `-ffast-math` here is real (~2x for the sum loop), but the precision loss may be larger than acceptable for some models.


*A robust fix that keeps the performance benefit*:


1. Validate at the function entry that no NaN is present in the input:


```
bool has_nan(const float *x, int n) {
    int flag = 0;
    for (int i = 0; i &#x3C; n; i++) {
        flag |= (x[i] != x[i]);   /* survives under default math */
    }
    return flag != 0;
}
```


The `flag |= (x[i] != x[i])` pattern is *not* safe under `-ffast-math`. Build the NaN-check function *without* `-ffast-math` and call it from the inference path.


2. Disable `-ffast-math` for the layer_norm function itself if the precision sensitivity is real. Use `#pragma float_control` (clang) or a function attribute (`__attribute__((optimize("no-fast-math")))`):


```
__attribute__((optimize("no-fast-math")))
float layer_norm(const float *x, int n) { /* ... */ }
```
3. If `-ffast-math` is acceptable for performance, document the assumption and add NaN-check at the layer boundary (above), so a NaN-laden tensor produces a clear error rather than corrupted output.


Tomás's recommended pattern in real llama.cpp-style code: per-file `-ffast-math`, with the layer-normalization function compiled separately under stricter flags, and a NaN-check pass at layer boundaries during development.


**Q2.** Marek inherits a Postgres patch that stores a numeric value as a `double`. He observes that the code does `if (x == 0.0)` in many places. Is this safe? Under what circumstances does it work, and under what circumstances does it fail?


**Answer:** The test `if (x == 0.0)` is safe *if* the value was explicitly assigned `0.0`, or comes from an operation that produces exact zero (subtraction of identical values, multiplication by zero of a finite value, integer-to-float conversion of zero). It fails when:


- `x` results from arithmetic that "should" be zero mathematically but has rounding residual. For example, `(1.0 / 3.0) * 3.0 - 1.0` is not exactly zero; it is approximately `2.22e-16`.
- `x` is `-0.0`. Then `x == 0.0` is *true* (IEEE 754 specifies `+0.0 == -0.0`), but the bit patterns differ, and downstream operations may behave differently.


Marek's review notes:


1. *For exact-zero semantics* (storage of "no value" as 0.0, sentinel-like uses), `x == 0.0` is correct. Document the intent.
2. *For approximate-zero semantics* (rounding-error tolerance), use `fabs(x) &#x3C; tol` with an appropriate `tol`. Note that the tolerance must be chosen with awareness of the scale of `x`.
3. *For sign-aware-zero semantics* (rare but real, e.g., when `+0.0` and `-0.0` produce different downstream behavior), use `signbit(x)` from `&#x3C;math.h>` to distinguish.


For Marek's Postgres patch, the answer depends on what the column semantically represents. If it stores "amount in dollars" with `0.00` being a legitimate value, `x == 0.0` is the right check. If it stores a numerical residual that should-be-zero from a computation, a tolerance is appropriate.


**Q3.** Write a function `bool is_safe_float_input(double x)` that returns true if `x` is a finite, non-NaN, non-subnormal value suitable for further computation, and false otherwise. The function must work correctly under default compile flags (not under `-ffast-math`).


Hint
Use `&#x3C;math.h>`'s `isfinite`, `isnan`, and `isnormal` macros. Consider whether `0.0` itself counts as "safe."


**Answer:**


```
#include &#x3C;math.h>
#include &#x3C;stdbool.h>

bool is_safe_float_input(double x) {
    if (isnan(x)) return false;
    if (isinf(x)) return false;
    /* subnormal values are valid but indicate very small magnitudes
       and may indicate underflow from upstream; treat as unsafe */
    if (x != 0.0 &#x26;&#x26; !isnormal(x)) return false;
    return true;
}
```


Notes:


- `isnan(x)` is the standard NaN test, preferred over `x != x` because it is named, intentional, and more likely to survive aggressive optimization.
- `isinf(x)` returns nonzero if `x` is `+inf` or `-inf`.
- `isnormal(x)` returns nonzero if `x` is a normal value (not zero, not subnormal, not NaN, not infinity). The check `!isnormal(x)` is true for zero and subnormals.
- The `x != 0.0` clause allows exact zero to pass while rejecting subnormals. Whether to accept zero depends on the function's contract; here we accept it as "the upstream legitimately produced zero."


A stricter version would also reject zero (`return isnormal(x);`), useful in cases where zero would cause downstream issues (division by zero). The function's caller documentation should clarify which contract it implements.


### Think Deeper


**Q1.** IEEE 754 floating point is widely viewed as a triumph: it standardized arithmetic across hardware and made numerical software portable. Yet many of its consequences (NaN propagation, signed zero, subnormals) cause programmer confusion and produce bugs. Argue both sides: is IEEE 754's complexity *worth keeping* as the standard for floating-point arithmetic, or *worth replacing* with a simpler scheme (e.g., trapping on NaN, eliminating signed zero, eliminating subnormals)?


**Discussion:** A balanced answer.


*The case for keeping.* IEEE 754's quirks are not arbitrary; each one solves a real numerical-software problem.


- *NaN propagation* lets a computation continue and signal failure at the boundary, rather than crashing on the first invalid operation. For long matrix computations, this is invaluable.
- *Signed zero* lets `atan2` and similar functions distinguish "approach from positive side" from "approach from negative side" in a continuous-mathematics sense.
- *Subnormals* preserve the converse property that `a - b == 0 implies a == b`. Without gradual underflow, two distinct very-small values can subtract to exactly zero (the true difference falls below the smallest *normal* representable value and flushes to 0), so the test "are they equal?" via "is the difference zero?" silently lies near zero. Subnormals fill the gap below the smallest normal, restoring monotonicity through the boundary.


The cost of removing these features is real numerical correctness for serious scientific code.


*The case for replacing.* The features are designed for serious numerical software, but most modern floating-point code is not serious numerical software. Most floating-point code is in graphics, machine learning, financial calculations, or geometry. For these:


- NaN propagation can mask bugs by allowing computation to continue past failure. A trap-on-NaN scheme catches the bug at the source.
- Signed zero is a frequent source of confusion and is almost never depended on outside the small `atan2`-style domain.
- Subnormals slow computation on many CPUs (they often invoke microcode rather than fast hardware paths) and rarely benefit application code.


A simpler scheme — "NaN traps, no signed zero, no subnormals" — would be faster and less error-prone for most workloads.


*The historical compromise.* IEEE 754 was standardized in 1985 by a committee that included numerical-software experts (William Kahan most prominently). They optimized for serious numerical software. The general-application case was a secondary concern. The result is a standard whose features are calibrated for a use case that is no longer the majority of floating-point code.


*Where the conversation is going in 2026.* Hardware is starting to support reduced-precision floats (bfloat16, float8 in ML accelerators) and posits (an alternative to IEEE 754 with different trade-offs). These are not replacements for IEEE 754 in general computing, but they show that the conversation has not ended.


*A working programmer's takeaway.* IEEE 754 is here to stay for the next decade. Learn its rules well enough to predict behavior. For most code, default flags and reasonable comparisons are sufficient. For numerical code, the features pay for themselves. For everything in between, awareness — knowing what NaN does, how signed zero behaves, what `-ffast-math` opts out of — is the defense.


**Q2.** A team writes their financial application in `double`. Their auditor flags it: "Floating point is inappropriate for currency. Use decimal or fixed-point." The team responds: "But IEEE 754 double has 15-17 decimal digits of precision, which is more than enough for any amount up to a trillion dollars." Who is right, and what does the right answer require the team to do?


**Discussion:** The auditor is right, for reasons the team's "15-17 digits of precision" framing obscures.


*Why the team's framing is insufficient.* IEEE 754 `double` has 15-17 decimal digits of *significand* precision. That is enough to represent any specific currency amount exactly *if you choose a representation that maps cleanly to binary*. But common currency representations do not. `0.1` (ten cents) is not representable exactly in binary `double`; it is `0.1000000000000000055511151231257827021181583404541015625`. Multiplying by 100 to "convert to cents" gives `10.000000000000000555...`, which rounds to 10. But repeating the operation across many additions accumulates error: summing 0.10 USD ten times gives `0.9999999999999999`, not `1.0`. Standard accounting practice (which audit standards demand) requires exact handling of currency to the smallest tracked unit, and `double` does not provide it.


*What the right answer requires.* The team should switch to integer cents (or to a decimal-floating type if their language supports one). Examples:


- Store `\$0.10` as the integer `10` (cents). All arithmetic is integer. The currency display is rendered by dividing by 100 and formatting. Errors do not accumulate.
- If decimal arithmetic is needed (interest computation, percentages), use a fixed-point representation: `int64_t` cents with explicit operations.
- If precision beyond cents is needed (e.g., taxation that involves fractions of a cent), use a higher-precision scaled-integer representation: `int64_t` ten-thousandths of a cent.


The team's response shows a misunderstanding of where floating-point precision is and is not. Precision in the significand is irrelevant; *representability* of the specific values matters, and binary floating point cannot represent most decimal currency amounts exactly.


*A working programmer's takeaway.* Floating point is for *continuous* quantities (physics, geometry, ML), where the small rounding errors are below the noise floor of the application. Floating point is *not* for *discrete* quantities (currency, item counts, exact sequence numbers), where exactness matters and rounding error compounds. The auditor's rule is the rule.


## Chapter Summary


This chapter covered the floating-point world that C exposes. IEEE 754 is the underlying specification, and C maps `float` and `double` to it directly. Signed zero, NaN, infinity, and subnormals are real values with specific semantics that occasionally bite. The `&#x3C;math.h>` macros (`isnan`, `isinf`, `isnormal`, `signbit`) are the supported tests.


The biggest 2026 hazard is `-ffast-math`, which opts out of IEEE 754 correctness in several ways and breaks idioms (`x != x`) that have worked since the 1980s. The defense is awareness, not avoidance: use the flag only when you have verified your code does not depend on the disabled cases.


Comparing floats requires tolerance for any value that came from non-trivial arithmetic. Fixed-epsilon constants are a sign of insufficient thought; relative tolerance scaled by magnitude is the standard idiom.


`long double` is platform-dependent and rarely worth using; prefer `double` or library extended-precision when needed.


For Sigrid's safety-critical context, floating point is used cautiously: no `-ffast-math`, boundary checks for NaN and infinity, fixed-point alternatives where determinism matters. For Tomás's inference-kernel context, `-ffast-math` is sometimes acceptable but must be documented and bounded by NaN checks at layer boundaries. For Marek's database context, `double` is rarely the right type for currency or counts; integer or decimal-scaled types are the auditor-approved alternatives.


Chapter 6 returns to pointers and arrays, with Marek's voice on three decades of pointer-style strata in long-lived production C. Pointer arithmetic, array decay, and the `restrict` keyword are the territory. Lie #1 (strict aliasing via pointer-cast type-punning) appears throughout. Chapter 7 follows with strings and the `strncpy` trap (Lie #2). Chapter 8 then develops the memory model and aliasing in depth, completing Part II.


The floating-point story is small in this book, befitting its small role in most systems code. When you need more depth — numerical analysis, scientific computing — the references are Goldberg's "What Every Computer Scientist Should Know About Floating-Point Arithmetic" and Higham's *Accuracy and Stability of Numerical Algorithms*. For the working C programmer in 2026, this chapter's level of literacy is usually enough.


---


*Next chapter: Pointers, Arrays, and the Decay Story.*

© Socratopia — socratopia.app← PreviousInteger Types Honestly — Width, Signedness, Promotion, C23 `_BitInt`, `<stdckdint.h>`Next →Pointers, Arrays, and the Decay Story•*Floating point is small in systems code but it stings when it bites; Sigrid stays cautious, Tomás bounds NaN at layer edges, Marek refuses double for money. Next chapter heads into pointers, arrays, and the decay story.

Download FreeSocratopia · No reading required · No language barrier