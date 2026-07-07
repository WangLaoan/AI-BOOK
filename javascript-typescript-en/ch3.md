# Chapter 3: Values, Coercion, and Equality


Helena Kowalski was on a 2024 conference panel about JavaScript's history when an audience member asked her the question every JavaScript speaker eventually gets: "If you could change one thing about JavaScript, what would it be?" Helena thought about it for a moment, then said, "I would not get rid of `==`. I would force every JavaScript developer to read the equality algorithm in the spec, once, all the way through. After that, they would be allowed to write code."


The room laughed, but Helena was being slightly serious. JavaScript's equality rules are infamous. The expression `[] == ![]` is `true`. The expression `null == undefined` is `true`, but `null === undefined` is `false`. The expression `'5' == 5` is `true`, but `'5' === 5` is `false`. New programmers see these and conclude that JavaScript is broken. Old programmers see these and remember: every behavior follows a specific rule, the rules are written down, and a working programmer can read them and predict any outcome.


This chapter is about those rules. It is also about values themselves: what counts as a primitive, what gets converted to what under which operations, and how the new Temporal API (stage 3 in 2026) fixes thirty years of broken Date handling. By the end you should be able to look at any JavaScript equality or coercion expression and predict the result.


## 3.1 Primitives and Objects, Revisited


We met the seven primitive types in Chapter 2. Let's look at them more carefully.


| Type | Example | `typeof` |
|---|---|---|
| undefined | `undefined` | `'undefined'` |
| null | `null` | `'object'` (the famous bug) |
| boolean | `true`, `false` | `'boolean'` |
| number | `42`, `3.14`, `NaN`, `Infinity` | `'number'` |
| string | `'hi'`, `"world"`, ``tmpl`` | `'string'` |
| symbol | `Symbol()`, `Symbol('id')` | `'symbol'` |
| bigint | `42n`, `0xffn` | `'bigint'` |


Primitives are immutable. You cannot modify a primitive value; you can only replace one variable's primitive with another. `'hello'.toUpperCase()` does not change `'hello'`; it returns a new string `'HELLO'`. This is in contrast to objects, where you can modify in place.


Primitives are compared by value. `'hello' === 'hello'` is true even if those two strings were typed separately, because they are equal primitive values. Objects are compared by reference, as we covered in Chapter 2.


### Number: One Type for All Numbers


JavaScript has a single numeric type, `number`, which is an IEEE 754 double-precision floating-point value. There is no `int` and `float` distinction (unlike C, Java, Go). All numeric literals are doubles. This has consequences.


```
console.log(0.1 + 0.2);           // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3);   // false
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991 (2^53 - 1)
console.log(Number.MAX_SAFE_INTEGER + 1); // 9007199254740992
console.log(Number.MAX_SAFE_INTEGER + 2); // 9007199254740992 (!! precision lost)
```


The first two lines are floating-point reality, not JavaScript-specific weirdness. Doubles cannot exactly represent `0.1` or `0.2`. The sum has a small error. Any language using IEEE 754 (which is almost every language) has the same behavior. The trap is that JavaScript shows you the imprecision directly, in formatted output, where many other languages hide it.


The third and fourth lines show JavaScript's integer-precision limit. A double has 53 bits of mantissa, so integers up to `2^53` (`Number.MAX_SAFE_INTEGER`, 9007199254740991) are representable exactly; beyond that, precision is lost. If you are working with database IDs or accounting amounts where exact integer arithmetic matters, you have two options: use `bigint` (`42n`, arbitrary precision), or use a library like `decimal.js` (for financial precision).


### BigInt: Arbitrary-Precision Integers


```
const big = 9007199254740993n; // suffix n makes it a bigint
console.log(big + 1n);          // 9007199254740994n
console.log(big + 1);           // TypeError: cannot mix bigint and number
console.log(big > 1000);        // true (comparison with number is allowed)
console.log(typeof big);        // 'bigint'
```


`bigint` is a separate primitive type, added in ES2020. It supports arbitrary-precision integer arithmetic. Mixing `bigint` and `number` in arithmetic operations throws a `TypeError`; you have to explicitly convert (`BigInt(42)`, `Number(big)`). Comparison operators work across types.


You will use `bigint` when:


- You need integers larger than `Number.MAX_SAFE_INTEGER` (cryptographic operations, IDs from Twitter/Discord-style snowflake schemes, certain financial calculations).
- You need exact integer arithmetic and cannot tolerate any precision loss.


Most application code does not need `bigint`. JSON does not directly support `bigint` (you have to serialize to string), which is the main practical headache.


### String, Symbol, Boolean


Strings are sequences of UTF-16 code units. (Yes, code units, not code points. This matters for emoji and other characters in the supplementary planes. We will cover this in Chapter 22.)


```
const s = 'Hello, Priya!';
console.log(s.length);            // 13
console.log(s.toUpperCase());      // 'HELLO, PRIYA!'
console.log(`Greeting: ${s}`);     // template literal
console.log('a' + 'b' + 'c');      // 'abc'
```


Template literals (backtick strings with `${expr}`) are the modern way to build strings with interpolation. They support multi-line strings without escaping newlines, and they support "tagged" templates (a function call that receives the template parts), which we will see in Chapter 22.


Symbols are unique identifiers. Every call to `Symbol()` returns a fresh, never-equal-to-anything-else value.


```
const a = Symbol('description');
const b = Symbol('description');
console.log(a === b);              // false: each call produces a unique symbol
console.log(a.description);        // 'description' (debug label)
```


Symbols are used as property keys when you want guaranteed non-collision (for example, in library code that adds a hidden property to user objects). They are also used as "well-known" markers in the language itself: `Symbol.iterator` is the symbol that identifies the iteration protocol, used by `for...of` loops and array destructuring.


Booleans are `true` and `false`. Nothing surprising.


### Undefined vs Null


JavaScript has *two* "no value" primitives. Why?


- `undefined` means "this thing has no value yet." It is the default value for declared-but-not-assigned variables, missing function parameters, and missing object properties.
- `null` means "this thing is intentionally empty." It is what *you* write when you want to express "no value here."


```
let x;
console.log(x); // undefined: declared but no value

function f(a, b) { return a; }
console.log(f(1)); // 1, but inside f, b was undefined

const obj = {};
console.log(obj.missing); // undefined

const empty = null; // intentional: "I am explicitly setting this to nothing"
```


In practice, most modern JavaScript code uses `undefined` for both meanings and reserves `null` for specific APIs (DOM nodes, JSON, certain database libraries that return `null` for SQL NULL). TypeScript with `strictNullChecks` forces you to handle both, which encourages picking one and being consistent.


A consistent style choice in 2026 codebases: use `undefined` everywhere; treat `null` as a value you accept from external sources (HTTP responses, databases) and immediately convert. Some teams do the opposite. Either is fine; mixing is the bug.


## 3.2 Coercion: When JavaScript Converts For You


JavaScript's most controversial feature is implicit type coercion. When you write an expression involving different types, JavaScript silently converts one or both operands to a compatible type. The rules are deterministic, but they are intricate, and they have produced famous puzzles.


There are three main coercion contexts:


1. **Arithmetic operators** (`+`, `-`, `*`, `/`, etc.)
2. **Logical contexts** (`if`, `?:`, `&#x26;&#x26;`, `||`, `!`)
3. **Equality operator** (`==`, the loose-equality)


Let's look at each.


### To Boolean


In a logical context, JavaScript converts the value to a boolean. The values that convert to `false` are called "falsy"; all others are "truthy."


The falsy values are exactly: `false`, `0`, `-0`, `0n`, `''` (empty string), `null`, `undefined`, `NaN`. That is the complete list. Everything else (including `[]`, `{}`, `'0'`, `'false'`) is truthy.


```
if (0) console.log('a');           // not printed
if ('') console.log('b');           // not printed
if (null) console.log('c');         // not printed
if (NaN) console.log('d');          // not printed
if ([]) console.log('e');           // printed (empty array is truthy)
if ({}) console.log('f');           // printed (empty object is truthy)
if ('0') console.log('g');          // printed (non-empty string)
if ('false') console.log('h');      // printed (non-empty string)
```


Most working programmers find these rules unsurprising after a week of practice. The two that bite people:


- `[]` is truthy, even though an empty array converts to `0` in arithmetic and to `''` in string concatenation. The reason: the logical context calls `ToBoolean`, which sees `[]` as an object, and all objects are truthy.
- `'0'` is truthy, even though `0` is falsy. A non-empty string is always truthy regardless of contents.


The practical rule: when you want to know "is this thing empty or missing," use specific checks. `if (arr.length === 0)`, `if (str === '')`, `if (val === undefined)`. The loose `if (val)` check works for most cases but mishandles `0`, `''`, and `false` when those are legitimate values.


### To Number


When an operator expects a number (`-`, `*`, `/`, `%`, `&#x3C;`, `>`, `&#x3C;=`, `>=`), the operand is converted to a number.


```
console.log('5' - 3);        // 2 (string '5' converted to number 5)
console.log('5' * 2);        // 10
console.log('5' / '2');      // 2.5 (both converted)
console.log(true + 1);       // 2 (true converts to 1)
console.log(false - 0);      // 0 (false converts to 0)
console.log('hello' - 1);    // NaN ('hello' converts to NaN)
console.log(null + 1);       // 1 (null converts to 0)
console.log(undefined + 1);  // NaN (undefined converts to NaN)
console.log([] - 0);         // 0 ([] converts to '' converts to 0)
console.log([1,2] - 0);      // NaN (['1','2'].join(',') = '1,2', not a number)
```


The conversion rules for `Number(x)`:


- `Number(undefined)` is `NaN`.
- `Number(null)` is `0`.
- `Number(true)` is `1`; `Number(false)` is `0`.
- `Number(string)` parses the string; whitespace and a few formats are accepted. `Number('')` is `0`. `Number('123')` is `123`. `Number('hello')` is `NaN`. `Number('123abc')` is `NaN` (unlike `parseInt`, which would return `123`).
- `Number(symbol)` throws a `TypeError`. Symbols cannot be implicitly converted.
- `Number(bigint)` always returns a regular number: `Number(42n)` is `42`. For bigints outside `Number.MAX_SAFE_INTEGER`, you simply get precision loss; the call never throws. The `TypeError` arises from *implicit* mixing of types, e.g. `42n + 1` (you cannot add a bigint and a number directly).
- `Number(object)` calls `valueOf()` then `toString()` and tries to convert the result.


That last rule is where weirdness comes from. `Number([])` is `0` because `[].toString()` is `''` and `Number('')` is `0`. `Number([1,2])` is `NaN` because `[1,2].toString()` is `'1,2'` and `Number('1,2')` is `NaN`. The conversion chains, but the chain is documented.


### To String


When an operator expects a string (template literals, string concatenation with `+` where at least one operand is a string), values are converted to strings.


```
console.log('value: ' + 5);          // 'value: 5'
console.log('value: ' + true);       // 'value: true'
console.log('value: ' + null);       // 'value: null'
console.log('value: ' + undefined);  // 'value: undefined'
console.log('value: ' + {});         // 'value: [object Object]'
console.log('value: ' + [1, 2, 3]);  // 'value: 1,2,3'
console.log(`value: ${5}`);          // 'value: 5'
```


`Object.toString()` returns `'[object Object]'` by default. Arrays override `toString` to call `join(',')`. Custom classes can override `toString` for nicer output, which is sometimes worth doing for debugging.


### The `+` Operator: Numeric or String?


`+` is the operator that produces the most surprise, because it has two modes: numeric addition and string concatenation. Which one runs depends on the operands.


The rule: if either operand is a string (after primitive coercion via `valueOf`/`toString`), `+` concatenates. Otherwise, both operands are converted to numbers and `+` adds.


```
console.log(1 + 1);            // 2 (number + number)
console.log('1' + 1);          // '11' (string + anything = concatenation)
console.log(1 + '1');          // '11' (same)
console.log(1 + 1 + '1');      // '21' (left-to-right: (1+1)='2', then '2'+'1'='21')
console.log('1' + 1 + 1);      // '111' (left-to-right: '1'+1='11', then '11'+1='111')
console.log([] + []);          // '' (both convert to '', then '' + '' = '')
console.log([] + {});          // '[object Object]' (([]).toString() + ({}).toString())
console.log({} + []);          // depends on context; usually '[object Object]'
console.log(1 + true);         // 2 (true converts to 1)
console.log(1 + null);         // 1 (null converts to 0)
console.log(1 + undefined);    // NaN (undefined converts to NaN)
```


The advice: do not write code that relies on `+` doing the right thing. If you mean concatenation, use a template literal: ``${a}${b}``. If you mean addition, ensure both operands are numbers. This costs nothing and prevents the bugs.


### Common Misconception


A common misconception about JavaScript coercion is that it is "wrong" or "broken." A more accurate description: the coercion rules *are* the language design. They were chosen in 1995 to make a beginner's language friendly, where typing `5 + '3'` should not crash the page (the original web context). The rules have been preserved for thirty years for the compatibility reasons we discussed in Chapter 1.


The actual problem is not that the rules are weird. The actual problem is that the rules are *implicit*, so a reader of code cannot tell what conversion is happening without remembering all of them. The 2026 fix is style: use strict equality (`===`), use template literals for concatenation, use `Number()` or `+x` for explicit number conversion, use `String(x)` or ``${x}`` for explicit string conversion. With those four habits, coercion is mostly invisible in code you write, even though the rules are still active under the hood.


## 3.3 Equality: == vs ===


The headline equality decision in JavaScript: `==` vs `===`. The general rule of thumb you have probably heard: "always use `===` unless you have a specific reason." That is correct advice for most working code. But you should understand why.


`===` (strict equality) returns `true` only when the operands are the same type and the same value.


`==` (loose equality, also called "abstract equality") follows a coercion algorithm: if the operands are different types, it converts one or both before comparing.


The loose-equality rules (simplified; the full spec is in ECMA-262 §7.2.15):


1. If types are the same, behave like `===`.
2. `null == undefined` is `true`. `null == anything else` (including `0`, `''`, `false`) is `false`.
3. If one operand is a number and the other is a string, convert the string to a number.
4. If one operand is a boolean, convert the boolean to a number (`true` to `1`, `false` to `0`).
5. If one operand is an object and the other is a primitive (number or string), convert the object to a primitive (via `valueOf`/`toString`). Symbols do not participate in this `ToPrimitive` path; comparing a Symbol against an object via `==` returns `false` without coercion.
6. Otherwise, return `false`.


```
console.log(1 == 1);              // true
console.log('1' == 1);            // true (string '1' converts to number 1)
console.log(true == 1);           // true (boolean converts to number)
console.log(null == undefined);   // true (special case)
console.log(null == 0);           // false (null is not coerced; special case)
console.log('' == 0);             // true ('' converts to 0)
console.log('0' == false);        // true (both convert to number 0)
console.log([] == false);         // true ([].toString() = '', '' to number = 0; false to number = 0)
console.log([] == 0);             // true (same reasoning)
console.log([] == ![]);           // true (![] = false; then [] == false as above)
console.log(NaN == NaN);          // false (NaN is never equal to anything, even itself)
console.log({} == {});            // false (both objects; reference comparison, different references)
```


The `[] == ![]` and `null == undefined` cases are the famous puzzles. Both are deterministic; neither is a bug. Both are also unlikely to come up in real code.


### When to Use `==`


The general rule: never. But there is one exception: `value == null` is a clean way to check "is this value either `null` or `undefined`." Because of rule 2 above, `value == null` is true only for those two values; it does not coerce `0`, `''`, or `false`.


```
if (user == null) {
  // user is null or undefined
}
// equivalent to:
if (user === null || user === undefined) { ... }
// also equivalent (modern):
if (user == null) { ... }  // same; uses the special case
```


Some style guides ban `==` entirely. Some allow `value == null` as the one exception. Either is defensible. The TC39 nullish-coalescing operator (`??`) and optional chaining (`?.`) have reduced the need for `== null` checks in modern code, but you still see it.


### Object.is: The Third Equality


ES6 added `Object.is(a, b)`, which is like `===` but with two refinements:


```
console.log(Object.is(NaN, NaN));   // true (=== returns false here)
console.log(Object.is(+0, -0));     // false (=== returns true here)
console.log(Object.is(0, 0));       // true
console.log(Object.is(1, '1'));     // false (no coercion)
```


`Object.is` treats `NaN` as equal to itself (more intuitive for sorting and Map keys) and treats `+0` and `-0` as distinct (more accurate when those zero-signs matter, which is rare but happens in some math contexts).


Most code uses `===`. `Object.is` exists for the specific cases where the `NaN` or `±0` behavior matters. The most common is checking `Object.is(prev, next)` in React-style reconciliation; React's default equality is `Object.is`.


## 3.4 Helena's PR Review: The Equality Trap


Helena reviewed a Crucible PR that contained this snippet, contributed by a new community member:


```
function isEmpty(value) {
  return value == null || value == '' || value == 0;
}
```


The author had intended to detect "missing or empty" values. The implementation is wrong, and the reason is exactly the coercion rules we just walked through.


`value == 0` is `true` for `0`, `null`, `false`, `''`, `[]`, `'0'`, and `[0]` (because `[0].toString()` is `'0'` which converts to `0`). The function would say a non-empty array `[0]` is "empty."


Helena suggested:


```
function isEmpty(value) {
  if (value == null) return true;          // null or undefined
  if (value === '') return true;            // empty string
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
}
```


This is longer but defensible. Each clause expresses a specific intention. There is no ambiguous coercion. The author was happy with the fix and the PR merged.


The lesson Helena added to her stock review comment: "Loose equality `==` is the single most common source of correctness bugs in beginner JavaScript code. The fix is not to memorize the rules; it is to write code that does not depend on them. If you find yourself reasoning about whether `==` coerces, you have already lost. Use `===`, use specific predicates, use `Array.isArray` and `typeof`. Make the intent visible."


## 3.5 The Temporal API: Fixing Thirty Years of Broken Date


JavaScript's built-in `Date` object is one of the most criticized parts of the language. It was modeled on Java's `java.util.Date`, which Java itself deprecated decades ago. Some of its many problems:


- Months are 0-indexed (`new Date(2026, 0, 15)` is January 15, 2026, not February).
- `Date` represents only a single instant in time, but the API mixes that with calendar concepts confusingly.
- There is no built-in handling of time zones beyond the local zone and UTC.
- Parsing is implementation-dependent; `Date.parse('2026-01-15')` may give different results across browsers.
- `Date` objects are mutable in some methods (e.g., `setMonth`) and immutable in others (the constructor).
- Adding a month is hard: `setMonth(getMonth() + 1)` does not handle the "last day of month" edge case.


For thirty years, the de facto solution was to use a library (Moment.js, then date-fns, then Day.js, then Luxon). Each library reinvented date handling on top of `Date`, with subtle bugs. In 2026, the Temporal API ships in major engines as the replacement.


### Temporal: The Mental Model


Temporal is a new namespace (`Temporal.*`) with several distinct types:


- `Temporal.Instant`: a point in time, with nanosecond precision.
- `Temporal.ZonedDateTime`: an Instant plus a time zone, giving you a "wall clock" reading.
- `Temporal.PlainDate`: a date with no time and no time zone (e.g., "January 15, 2026").
- `Temporal.PlainDateTime`: a date and time with no time zone (e.g., "January 15, 2026 at 2:30 PM in some unspecified zone").
- `Temporal.PlainTime`: a time of day with no date.
- `Temporal.Duration`: a length of time (e.g., "3 hours, 15 minutes").
- `Temporal.PlainYearMonth`, `Temporal.PlainMonthDay`: partial dates.


The split is deliberate. The old `Date` conflated "an instant in physical time" with "a calendar reading in a specific zone." Temporal separates them. If you mean "the moment the order was placed," you use `Instant`. If you mean "the date on the user's calendar," you use `PlainDate` or `ZonedDateTime` (depending on whether the zone matters).


```
// 2026 Temporal API examples

const now = Temporal.Now.instant();
console.log(now.toString()); // '2026-05-17T19:30:00.000000000Z'

const tokyo = Temporal.Now.zonedDateTimeISO('Asia/Tokyo');
console.log(tokyo.toString());
// '2026-05-18T04:30:00.000000000+09:00[Asia/Tokyo]'

const birthday = Temporal.PlainDate.from('2026-07-04');
const inAMonth = birthday.add({ months: 1 });
console.log(inAMonth.toString()); // '2026-08-04'

const duration = Temporal.Duration.from({ hours: 3, minutes: 15 });
console.log(duration.total({ unit: 'minutes' })); // 195

// Compare dates
const a = Temporal.PlainDate.from('2026-05-17');
const b = Temporal.PlainDate.from('2026-05-18');
console.log(Temporal.PlainDate.compare(a, b)); // -1 (a is before b)

// Time zone arithmetic that respects DST
const meeting = Temporal.ZonedDateTime.from('2026-03-08T02:00[America/New_York]');
const after = meeting.add({ hours: 24 });
console.log(after.toString());
// 24 hours later, possibly crossing DST boundary, correctly handled
```


Notice what is *not* here: no implicit time zone, no 0-indexed months, no mutation, no parsing ambiguity. Every Temporal type is immutable; every operation returns a new value. Every type has a well-defined ISO 8601 string representation that round-trips through `from`/`toString`.


### Practical Adoption in 2026


As of mid-2026, Temporal has stabilized in Firefox; Chromium and Safari ship it behind a flag in their stable channels; Node 22 supports it behind a flag, and Node 24 has expanded support (still gated in some configurations). Cloudflare Workers, Bun, and Deno all expose it. For the current, authoritative cross-engine state, check `caniuse.com/temporal`.


A working team migration looks like:


1. New code: use Temporal directly.
2. Existing date-fns or Day.js: leave alone, but plan to migrate.
3. Boundary code (parsing user input, serializing to API): use `Date.toISOString()` and `Temporal.Instant.from()` to convert at the boundary.


Helena's Crucible 6.0 release in early 2026 dropped Day.js and used Temporal directly. The dependency removal saved 30KB from the bundle. The schema for validating ISO date strings became:


```
const isoDateString = z.string().refine((s) => {
  try { Temporal.PlainDate.from(s); return true; } catch { return false; }
}, 'Invalid ISO date');
```


This is the kind of upgrade that 2024-era libraries were waiting for. We will see Zod and date validation again in Chapter 28.


## 3.6 Priya's Edge-Side Date Bug


A few weeks into Priya's tenure at Lumen Edge, a customer reported that nightly batch reports were sometimes off by a day. The reports were generated on Cloudflare Workers (which run at the data center closest to the request, in some time zone) and stamped with a date. Sometimes the customer in Tokyo saw a report stamped `2026-05-16` for what they considered May 17.


The bug was:


```
const today = new Date().toISOString().slice(0, 10);
```


This code takes "now" (an Instant), converts to UTC ISO string, and slices the date portion. So the result is the UTC date, not the customer's date. When the Worker runs at 23:00 UTC and the customer is at UTC+9 (already May 17), the report gets stamped May 16.


The fix with Temporal:


```
const today = Temporal.Now.zonedDateTimeISO(customer.timeZone).toPlainDate().toString();
```


This reads "now in the customer's time zone, take just the date, format as ISO." The result is correct regardless of where the Worker runs. The `customer.timeZone` comes from the customer profile (e.g., `'Asia/Tokyo'`).


The Date-based workaround would have been a manual time-zone offset calculation, which is exactly the kind of code that goes wrong with daylight-saving transitions. Temporal handles DST automatically because it carries the time-zone identifier.


This is the kind of bug edge runtimes magnify: at the edge, "now" is always in some zone, and your code does not know which one without explicit handling. We will return to time-zone-aware request handling in Chapter 17 (when we cover Durable Objects, which often run scheduled tasks in customer-relevant time zones).


## 3.7 Equality and Comparison in Collections


`Set`, `Map`, and `WeakSet`/`WeakMap` are the modern collection types. They use specific equality semantics that are worth understanding.


`Set` and `Map` use a comparison called "SameValueZero." It is like `Object.is`, except `+0` and `-0` are considered equal (the "zero" in the name). So:


```
const set = new Set();
set.add(NaN);
set.add(NaN);
console.log(set.size); // 1 (NaN treated as equal to NaN)

const map = new Map();
map.set(NaN, 'a');
map.set(NaN, 'b');
console.log(map.size); // 1
console.log(map.get(NaN)); // 'b'

set.add({});
set.add({});
console.log(set.size); // 3 (two different objects, both added)
```


Objects are compared by reference in `Set` and `Map`. If you want value-based equality, you must either:


- Compute a unique key for each object (a string or number) and use that as the Map key, or
- Use a library that supports structural equality.


This is one of the few places where JavaScript's primitive-vs-object distinction is sharp.


`WeakSet` and `WeakMap` are like `Set` and `Map`, except:


- They accept objects and non-registered Symbols as keys (since TC39 Stage 4 in 2023); other primitives are still rejected.
- The keys are weakly referenced: if the object becomes garbage-collectable, the entry is removed automatically.
- They are not iterable. You cannot list their contents.


`WeakMap` is the standard tool for "associate some data with an object without preventing the object from being garbage-collected." Common uses: caches, private state for classes (before `#` private fields), DOM-element-to-data mappings.


```
const cache = new WeakMap();
function expensiveOperation(obj) {
  if (cache.has(obj)) return cache.get(obj);
  const result = /* expensive computation */;
  cache.set(obj, result);
  return result;
}
// When obj is garbage-collected, the cache entry vanishes
```


This is the right pattern; the alternative (a plain `Map`) would prevent garbage collection of every key ever added.


### AI Collaboration Sidebar: Dialogue Transcript


Priya: I have a function that returns the date for a customer. The Workers code does `new Date().toISOString().slice(0, 10)` and it's wrong for non-UTC customers. Fix it.


Claude: You could use `toLocaleDateString` with the customer's locale. For example:


```
const today = new Date().toLocaleDateString('ja-JP', { timeZone: 'Asia/Tokyo' });
```


Priya: That returns `'2026/5/17'`, not ISO format `'2026-05-17'`. Also, locale strings vary across runtimes. What about Temporal?


Claude: Right, Temporal is more appropriate here. The 2026 API:


```
const today = Temporal.Now.plainDateISO(customer.timeZone).toString();
```


Priya: Is `plainDateISO` the right method? I thought it was `zonedDateTimeISO`.


Claude: Both exist. `Temporal.Now.zonedDateTimeISO(zone)` returns a `ZonedDateTime`. `Temporal.Now.plainDateISO(zone)` returns a `PlainDate` directly. The latter is simpler when you only need the date.


Priya: What if `customer.timeZone` is missing?


Claude: `Temporal.Now.plainDateISO()` with no argument uses the system time zone. For a Workers handler, that's not deterministic (could be any data center). Default to UTC explicitly:


```
const today = Temporal.Now.plainDateISO(customer.timeZone ?? 'UTC').toString();
```


Priya: Good. What if it's an invalid time-zone string?


Claude: `Temporal.Now.plainDateISO('garbage')` throws `RangeError: Invalid time zone specified`. You should validate `customer.timeZone` at the boundary (when you read it from the database or user input), not silently default. Validate-at-boundary is the principle.


Priya: Agreed. Show me a Zod schema for IANA time-zone strings.


Claude: There's no perfect Zod refinement (the full IANA list is large and changes). The pragmatic approach is to use Temporal itself:


```
const zoneSchema = z.string().refine((tz) => {
  try { new Intl.DateTimeFormat('en', { timeZone: tz }); return true; } catch { return false; }
}, 'Invalid IANA time zone');
```


This delegates to the runtime's own time-zone table, which is what Temporal uses under the hood.


What this transcript shows: the LLM was right in two out of three first attempts, and one of the right-looking suggestions (`toLocaleDateString`) was subtly wrong (format inconsistency, runtime variation). The fix came from Priya knowing what the right answer looked like (ISO format, Temporal, explicit defaulting). The LLM is useful when you can spot the lie. When you cannot, the LLM is dangerous.


## 3.8 Wrap-Up: Coercion as a Choice


JavaScript's coercion rules are a choice the language made in 1995 and has lived with ever since. The choice was: keep beginners' programs running even when they mix types in obviously wrong ways. The cost was: every program in the language has to either understand the rules or use stricter alternatives to avoid them.


Modern JavaScript style is the strict alternative. Use `===`. Use explicit conversions (`Number(x)`, `String(x)`, `Boolean(x)`). Use template literals for string-building. Use specific predicates (`Array.isArray`, `typeof === 'string'`). With these habits, coercion is mostly invisible in code you write, even though the rules still govern the rare cases where you accept a value from untrusted input.


The Temporal API replaces three decades of broken `Date` with a deliberate, immutable, time-zone-aware design. Its adoption in 2026 is the most important "fix" JavaScript has shipped in a decade. Learn it once; use it forever.


Chapter 4 takes us into scope, hoisting, `this`, and closures, the execution-model layer that makes JavaScript's runtime behavior coherent. Together with Chapters 2 and 3, that completes the foundation. Then Part II's TypeScript discussion can begin.


## 3.X Exercises


### Concept Check


**Q1.** What does each of the following log, and why?


```
console.log(typeof null);
console.log(typeof undefined);
console.log(typeof NaN);
console.log(NaN === NaN);
console.log(Object.is(NaN, NaN));
```


Hint
Recall the historical `typeof null === 'object'` quirk, and that `NaN` is the only value not equal to itself under `===`.


**Answer:**


```
'object'
'undefined'
'number'
false
true
```


- `typeof null` is `'object'` because of the 1995 tag-bit accident, preserved for compatibility (Chapter 1).
- `typeof undefined` is `'undefined'`, the type's own name.
- `typeof NaN` is `'number'`. NaN is a special number value (IEEE 754's "Not a Number"), but its type is still number.
- `NaN === NaN` is `false`. The IEEE 754 spec defines NaN as never equal to itself. JavaScript follows the spec.
- `Object.is(NaN, NaN)` is `true`. `Object.is` is a refinement of `===` that treats NaN as equal to itself. This is more intuitive for collection keys and React-style reconciliation.


**Q2.** Predict the result of each expression. Then explain in one sentence which coercion rule applies.


```
'5' - 3
'5' + 3
true + true
[] + {}
[] + []
null + undefined
0 == false
0 == '0'
0 == ''
0 == []
```


Hint
The `+` operator concatenates if either operand is a string (after primitive conversion); otherwise it adds numerically. `==` follows the loose-equality rules from §3.3.


**Answer:**


- `'5' - 3` is `2`. Subtraction converts both operands to numbers.
- `'5' + 3` is `'53'`. One operand is a string, so `+` concatenates.
- `true + true` is `2`. Both booleans convert to numbers (`1` and `1`).
- `[] + {}` is `'[object Object]'`. Both convert to primitives: `[]` becomes `''`; `{}` becomes `'[object Object]'`. Then `'' + '[object Object]' = '[object Object]'`.
- `[] + []` is `''`. Both convert to `''`; `'' + '' = ''`.
- `null + undefined` is `NaN`. `+` is numeric here (neither operand is a string-after-coercion); `null` to number is `0`, `undefined` to number is `NaN`; `0 + NaN = NaN`.
- `0 == false` is `true`. Booleans convert to numbers; `0 == 0`.
- `0 == '0'` is `true`. Strings convert to numbers; `0 == 0`.
- `0 == ''` is `true`. Empty string converts to `0`; `0 == 0`.
- `0 == []` is `true`. `[]` converts to `''` then to `0`; `0 == 0`.


Each of these follows a specific clause in the abstract-equality algorithm. None of them is a bug; all of them are reasons to use `===` instead of `==`.


**Q3.** A teammate insists that `0.1 + 0.2 !== 0.3` is a JavaScript bug. Set them straight in two sentences. Show with code that other languages have the same behavior.


Hint
IEEE 754. Every language using doubles has this. Python, Java, Go, Rust, C# all do.


**Answer:**


This is not a JavaScript bug; it is a consequence of IEEE 754 double-precision floating-point arithmetic, used by every language with a "float" or "double" type. JavaScript exposes the imprecise result directly in output, but the imprecision exists everywhere; languages like Python and Java just often format the output to hide it.


```
console.log(0.1 + 0.2); // 0.30000000000000004
```


```
>>> 0.1 + 0.2
0.30000000000000004
```


```
fmt.Println(0.1 + 0.2) // 0.30000000000000004
```


If exact decimal arithmetic matters (financial, accounting), use `BigInt` (for integer multiples of cents), or a decimal library like `decimal.js`. Never compare floats with `===`; use a tolerance: `Math.abs(a - b) &#x3C; 1e-9`.


**Q4.** Write three different `if` conditions that distinguish a user-supplied "empty" input from a legitimate zero. The input could be `0`, `''`, `null`, `undefined`, or a real value like `42`.


Hint
The naive `if (input)` treats `0` as missing. You need specific predicates.


**Answer:**


```
// Option 1: only null/undefined count as missing
if (input == null) { /* missing */ }

// Option 2: missing means specifically undefined
if (input === undefined) { /* missing */ }

// Option 3: missing means null, undefined, or empty string
if (input === null || input === undefined || input === '') { /* missing */ }
```


Which to use depends on the API contract. For numeric inputs where `0` is legitimate, options 1, 2, or 3 all work. For inputs where you also want to reject empty strings, option 3 is the right one. The wrong choice — `if (!input)` — coerces to boolean and treats `0` as missing.


In modern code, the nullish-coalescing operator `??` makes this cleaner: `const value = input ?? defaultValue`. This applies the default only when `input` is `null` or `undefined`, not when it is `0` or `''`. Compare to `||`, which would apply the default for any falsy value including `0`.


**Q5.** Show two cases where `==` could silently produce wrong results, and explain how to rewrite each safely.


Hint
Think about user input where the values look similar but have different types.


**Answer:**


Case 1: Comparing a form-input string to a number.


```
// Wrong: comparing '0' (the string from a form) to a numeric flag
if (formInput == 0) { /* user typed something that converts to 0 */ }

// Right: explicit conversion or comparison
if (Number(formInput) === 0 &#x26;&#x26; formInput !== '') { /* legitimate zero */ }
```


The `==` form is true for `''` (empty input), `'0'`, `'0.0'`, and many other inputs you might not want to treat as "user typed zero."


Case 2: Detecting null IDs.


```
// Wrong: id 0 (legitimate) is treated as missing
if (id == false) { /* missing */ }

// Right: explicit null check
if (id == null) { /* missing */ }  // matches null and undefined
// or:
if (id === null) { /* explicitly null */ }
```


The pattern in production code is to use `===` for value equality and reserve `==` only for the `value == null` idiom (which compares to both `null` and `undefined`).


**Q6.** Why does `Temporal.PlainDate.from('2026-02-30')` throw an error, while `new Date('2026-02-30')` silently rolls over to a March date?


Hint
Temporal is strict by design.


**Answer:**


`Temporal` validates input strictly. `'2026-02-30'` is not a real date (February has 28 days in 2026, since it's not a leap year), so `Temporal.PlainDate.from('2026-02-30')` throws `RangeError`. The error tells you something is wrong with your input.


`Date` is permissive: `new Date('2026-02-30')` accepts the input and silently constructs March 2, 2026 by "rolling over" the extra days. This was a deliberate (if questionable) Java-era choice. It produces no error but yields wrong results if your code assumed the input was a valid date.


The strictness of Temporal is one of its biggest wins. Invalid input causes loud failures that you can fix during development, rather than silent corruption that surfaces in production data.


### Application Problems


**Q1.** Write a function `safeNumber(value)` that converts the input to a number if possible, and returns `null` if not. Handle: actual numbers, numeric strings (like `'42'`, `'3.14'`), boolean values, and reject `NaN`, empty strings, and undefined.


**AI-collaboration sub-question:** If you ask an LLM for "convert string to number safely," it may suggest `parseInt(s)`. Why is that wrong for "3.14"? When is `parseInt` actually the right tool?


Hint
`Number(x)` does the kind of conversion you want here; you just need to guard against `NaN`. `parseInt` truncates and behaves differently from `Number`.


**Answer:**


```
function safeNumber(value) {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  if (Number.isNaN(n)) return null;
  return n;
}

console.log(safeNumber(42));       // 42
console.log(safeNumber('3.14'));   // 3.14
console.log(safeNumber('abc'));    // null
console.log(safeNumber(''));       // null
console.log(safeNumber(null));     // null
console.log(safeNumber(true));     // 1
console.log(safeNumber('  42  ')); // 42 (Number trims whitespace)
```


For the AI sub-question: `parseInt('3.14')` returns `3`, dropping the decimal portion. That's wrong for our requirement (we want `3.14`). `parseInt` is the right tool when you genuinely want to parse the leading integer portion of a string: e.g., parsing `'123px'` from CSS-like strings, where you want the `123`. For general "convert any value to a number if possible," use `Number()`.


Note also: `parseInt('0x10')` is `16` (hex), `parseInt('010')` is `10` in modern JS (octal interpretation was removed in ES5; older docs may say `8`). The radix argument (`parseInt('010', 10)`) avoids surprises. But again: for general conversion, use `Number()`.


**Q2.** Compute the number of seconds between two ISO date-time strings using Temporal. Handle both `Instant` (UTC moments) and `ZonedDateTime` (local-with-zone) inputs. Return `null` for invalid input.


**AI-collaboration sub-question:** If the LLM uses `new Date(a) - new Date(b)` to compute the difference and then divides by 1000, what's the risk in 2026 production code? When is it acceptable?


Hint
`Temporal.Instant.from(string)` parses ISO strings. `Temporal.Instant.compare` and `since` produce durations.


**Answer:**


```
function secondsBetween(a: string, b: string): number | null {
  try {
    const instantA = Temporal.Instant.from(a);
    const instantB = Temporal.Instant.from(b);
    const duration = instantA.since(instantB);
    return duration.total({ unit: 'seconds' });
  } catch {
    return null;
  }
}

console.log(secondsBetween('2026-05-17T12:00:00Z', '2026-05-17T12:00:30Z'));
// -30 (a is 30 seconds before b)

console.log(secondsBetween('2026-05-17T12:00:00+09:00', '2026-05-17T12:00:00Z'));
// -32400 (the Tokyo time is 9 hours before UTC noon)
```


`Temporal.Instant.from` accepts any ISO 8601 string with offset or `Z`. It correctly interprets time-zone offsets when computing the underlying instant. `since` returns a `Duration`; `total({ unit: 'seconds' })` flattens it to a number.


For the AI sub-question: `new Date(a) - new Date(b)` works for many cases but has pitfalls. `Date` parsing is implementation-defined for some formats. `Date` only has millisecond precision. The result is a number, so type confusion is possible. In 2026 production code, Temporal is preferred for new code. The `Date` arithmetic approach is acceptable for legacy codebases not yet migrated, or for one-off scripts where dependencies are not worth setting up.


**Q3.** Write `deepEqual(a, b)` that returns `true` if `a` and `b` have structurally equal contents, handling: primitives (including `NaN`), arrays, plain objects, and `Date` objects. Reject objects of different prototypes (treat `new Map()` and `{}` as not equal even if both are empty).


**AI-collaboration sub-question:** If you ask an LLM for `deepEqual`, it may produce code that uses `JSON.stringify(a) === JSON.stringify(b)`. List three cases where that fails.


Hint
Compare types first, then recurse. Use `Object.is` for primitives to handle NaN. Handle `Date` specially.


**Answer:**


```
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  if (a === null || b === null) return false;
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;

  if (a instanceof Date) return a.getTime() === b.getTime();

  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i]));
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => deepEqual(a[k], b[k]));
}

console.log(deepEqual({ x: 1, y: [2, 3] }, { x: 1, y: [2, 3] })); // true
console.log(deepEqual([NaN], [NaN]));                              // true (Object.is)
console.log(deepEqual(new Date(2026, 0, 1), new Date(2026, 0, 1))); // true
console.log(deepEqual({}, new Map()));                              // false (different prototypes)
```


For the AI sub-question: `JSON.stringify` comparison fails for:


1. `NaN`, `Infinity`, `undefined`: these serialize to `null` or are omitted. So `JSON.stringify(NaN)` is `'null'`, and two NaNs look equal but the JSON loses precision.
2. Property order: `{a:1,b:2}` and `{b:2,a:1}` are structurally equal but serialize differently. JSON.stringify does not normalize key order.
3. Circular references: `JSON.stringify` throws on cycles. A custom `deepEqual` can handle them with a `WeakSet` of seen nodes.


Other failures: `Date` objects serialize to ISO strings (which is fine for equality but lossy for typed equality), `Map`/`Set` serialize to `{}`/`null`, functions serialize to `undefined`/omitted, `Symbol` keys are dropped. The JSON-stringify shortcut is brittle.


**Q4.** A user form submits a date in `YYYY-MM-DD` format. Write a validator using Temporal that returns `true` if the input is a valid past or current date (not in the future) and `false` otherwise. Treat dates in the user's time zone (assume `userZone` is provided).


**AI-collaboration sub-question:** If the LLM produces `new Date(input) &#x3C;= new Date()`, list two bugs.


Hint
Parse with `Temporal.PlainDate.from`. Compare against `Temporal.Now.plainDateISO(userZone)`. Catch the parse error.


**Answer:**


```
function isValidPastOrToday(input: string, userZone: string): boolean {
  try {
    const inputDate = Temporal.PlainDate.from(input);
    const today = Temporal.Now.plainDateISO(userZone);
    return Temporal.PlainDate.compare(inputDate, today) &#x3C;= 0;
  } catch {
    return false;
  }
}

console.log(isValidPastOrToday('2026-05-17', 'America/New_York')); // depends on today
console.log(isValidPastOrToday('2030-01-01', 'America/New_York')); // false (future)
console.log(isValidPastOrToday('2026-02-30', 'America/New_York')); // false (invalid)
console.log(isValidPastOrToday('not a date', 'America/New_York')); // false (parse error)
```


For the AI sub-question:


1. `new Date('2026-05-17')` parses as UTC midnight, but `new Date()` returns the current instant. If the user is east of UTC, the comparison may incorrectly say "today" is "in the future" near midnight UTC.
2. `new Date('2026-02-30')` does not throw; it rolls over silently to March 2. So an invalid date passes the validation and is treated as a valid past date.


Both bugs are silent. Temporal catches them.


### Think Deeper


**Q1.** JavaScript has both `null` and `undefined`. Most languages have one or the other. Argue that this is a feature. Then argue it is a bug. What is the safest modern style?


**Discussion:** As a feature: the two values let you distinguish "the system has not given me a value" (`undefined`) from "I am explicitly stating no value" (`null`). In a function with an optional parameter, `undefined` means "the caller did not pass anything"; `null` means "the caller explicitly passed null." Database APIs use `null` to represent SQL NULL distinctly from "missing column." JSON has `null` but not `undefined`, so APIs that parse JSON often use `null` consistently. There is real semantic information in having both.


As a bug: most code does not need the distinction, and forgetting which case is which produces bugs. `someObj.field` is `undefined` if the field is missing, but `null` if the field is present with a null value, and many predicates treat these the same way. TypeScript with `strictNullChecks` makes you handle both, doubling the verbosity. Some teams (Sindre Sorhus among them) argue strongly for `undefined`-only style.


The safest modern style: pick one and be consistent. The 2026 default in TypeScript codebases is to use `undefined` for "missing" and `null` only where an external system (database, HTTP API) uses it. Convert at the boundary. Use `?? defaultValue` for nullish coalescing, which works equally for both.


The exception: APIs that *must* distinguish are rare but real. Patch operations ("update this field to X, leave that field alone") use `undefined` for "leave alone" and `null` for "set to null." If your API has this requirement, embrace the distinction; otherwise, simplify.


**Q2.** Argue that `==` (loose equality) was a mistake in JavaScript's design. Then argue it was the right choice for a beginner-friendly browser language. Where does the truth lie?


**Discussion:** Argue mistake: `==` is a coercion-trigger operator. It silently converts types and produces results that surprise developers. Every modern style guide bans it. The complexity of the abstract-equality algorithm is large; the rules cannot be memorized casually. The fix (always use `===`) is nearly universal. The feature contributes complexity without contributing value to modern code.


Argue right choice: in 1995, JavaScript was meant for non-programmer users to add simple interactivity to web pages. `if (formInput == 5)` should "just work" whether `formInput` came from `&#x3C;input>` (a string) or a numeric source. A beginner who has not yet learned about types should not have to think about types. The friendly conversion was a deliberate accessibility choice. It made JavaScript usable for a much wider audience than a strict-typed language would have been.


Truth: both. The choice was right for 1995's context (beginners, browser scripting, no professional developer audience) and wrong for 2026's context (production code, full applications, mature engineering teams). The language carries the choice forever because of the compatibility commitment. Modern style sidesteps it by enforcing `===` through linters; the loose operator remains in the language but is not used in code written after 2018 or so.


The deeper lesson: language design choices for novice friendliness can become anti-features when the audience changes. Python made similar choices (dynamic typing, no required type annotations) that were brilliant in 1995 and remain ergonomic, but that contributed to the typing-debt that PEP 484 (gradual typing) and tools like mypy are now addressing. Every successful language eventually faces this transition.


**Q3.** Temporal will replace Date in new JavaScript code over the next several years. Argue this transition will be smooth. Then argue it will be painful. What's your best estimate of how long the migration takes in real codebases?


**Discussion:** Smooth case: Temporal is purely additive. Date stays in the language forever (compatibility). Code does not need to migrate; new code can use Temporal, old code stays. Libraries like Day.js and date-fns can rewrite their implementations on top of Temporal and keep the same external API. Most application code does not interact with Date directly; it uses a library. So the migration is mostly "library maintainers adopt Temporal internally" and "new code uses Temporal directly."


Painful case: codebases with thousands of `new Date(...)` calls do not migrate automatically. The semantic differences (immutable Temporal vs mutable Date; explicit time zones vs implicit) require code changes, not just API changes. Date stores instants; Temporal has multiple types. Mapping `new Date(year, month, day)` (local zone, midnight) to Temporal requires a decision: is this a `PlainDate`, a `PlainDateTime`, or a `ZonedDateTime`? The right answer depends on what the original code intended, which is often not clear from the call site. Tools (codemods) can do mechanical conversion but cannot decide semantics.


Best estimate: 5-7 years for full migration in a typical mid-size codebase. The first 18 months: library maintainers adopt internally. Next 2-3 years: greenfield code uses Temporal directly; mixed codebases. Next 2-3 years: codemods and patient refactoring migrate legacy. After that: Date is still in the language and still used by some code, but new code overwhelmingly uses Temporal.


For comparison: ES6 classes shipped in 2015, and there is still ES5-style constructor function code in 2026 codebases. Language features ship slowly into real codebases. The good news is that Temporal does not force migration; both can coexist. The not-quite-good news is that mixed code is harder to reason about than uniformly-old or uniformly-new code.


## Chapter Summary


JavaScript has seven primitive types (undefined, null, boolean, number, string, symbol, bigint) and one object type that covers everything else. Primitives are immutable and compared by value; objects are compared by reference. The unified number type uses IEEE 754 doubles, which means floating-point imprecision is exposed directly (`0.1 + 0.2 !== 0.3`), and integer precision is limited to `Number.MAX_SAFE_INTEGER` (`2^53 - 1`, or 9007199254740991).


Coercion is implicit type conversion. The rules are deterministic but intricate: arithmetic operators convert to number, logical contexts convert to boolean, the `==` operator follows a multi-step coercion algorithm, and `+` is special because it concatenates strings or adds numbers depending on operands. Modern style avoids implicit coercion by using `===`, template literals, and explicit conversion functions.


Equality has three forms: `===` (strict), `==` (coercion), and `Object.is` (strict plus NaN/+0/-0 refinements). Use `===` by default. The only common `==` idiom is `value == null` (matches both null and undefined). `Object.is` shows up in React-style reconciliation and Map keys.


The Temporal API, shipping across major engines in 2026, replaces `Date` with a deliberate design: separate types for instants, zoned date-times, plain dates, durations; immutable values; strict parsing; time-zone-aware arithmetic. New code in 2026 should use Temporal directly. The migration of existing code is gradual; both APIs coexist in the language.


Helena's review caught the most common loose-equality bug: a function intended to detect "empty" values that accidentally matches `[0]` and similar inputs. Priya's Workers code had a date-stamping bug caused by ambient time zones, fixed by Temporal. Both illustrate why modern style (strict equality, Temporal, explicit conversion) is more than a stylistic preference; it is the way to write code that does not depend on the historical quirks.


Chapter 4 tackles scope, hoisting, `this`, and closures, the runtime-execution layer that, together with the object model (Chapter 2) and value model (this chapter), completes the JavaScript foundation. After that, Part II turns to TypeScript, the surface most working JavaScript developers actually use in 2026.

© Socratopia — socratopia.app← PreviousThe JS Mental Model: Objects, Prototypes, First-Class FunctionsNext →Scope, Hoisting, `this`, and Closures•*Helena's empty-value catch and Priya's edge-side time-zone bug both close out here, and the chapter lands on a simple line: coercion is a choice, and the modern style is to make it explicit every time — Chapter 4 then dives into scope, hoisting, this, and closures; want to keep the streak going?

Download FreeSocratopia · No reading required · No language barrier