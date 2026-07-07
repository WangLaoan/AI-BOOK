# Chapter 6: TS Fundamentals + Narrowing + Discriminated Unions + Exhaustiveness


Marcus had been at Verdant for nine months when he started keeping a small index card on his desk titled "TS leverage." It listed the four TypeScript features he reached for most often, and that he insisted every new hire learn first. Not generics. Not conditional types. Just these four: literal types, unions and intersections, narrowing, and discriminated unions. Master those four, he claimed, and you have 70% of practical TypeScript.


The card has not changed in four years. It is the same four features in May 2026 that it was in 2022. Conditional types are interesting; mapped types are useful in specific places; template literal types are clever; but the bread-and-butter of production TypeScript is the four on the card. This chapter teaches them.


## 6.1 The Type Primitives You Will Use Daily


TypeScript's core types map directly to JavaScript's runtime types, with some additions:


```
let n: number;
let s: string;
let b: boolean;
let bg: bigint;
let sym: symbol;
let u: undefined;
let nl: null;
let v: void;        // for functions that don't return anything
let nev: never;     // for functions that never return (throw or infinite loop)
let unk: unknown;   // the safer 'any'
let a: any;         // the unsafe 'any'
```


Most of these are familiar. `void`, `never`, and `unknown` are TypeScript additions.


`void` is the return type of functions that do not return a useful value (`function logIt(msg: string): void`). The value `undefined` is assignable to `void`, but you cannot use a `void`-typed value for anything meaningful.


`never` is for code paths that never produce a value: a function that always throws, an infinite loop, the impossible branch of an exhaustiveness check. We will see exhaustiveness uses in §6.4.


`unknown` is the recommended replacement for `any`. You can assign any value to an `unknown`, but you must narrow it before using it. We saw this in Chapter 5.


### Definition: `unknown`


`unknown` is the top type in TypeScript: every value is assignable to `unknown`, but a value of static type `unknown` is assignable only to `unknown` or `any`. Before you can read a property, call a method, or do arithmetic on an `unknown`, you must narrow it.


In plain language: `unknown` is the type you give a value when you have not yet decided what it is. The compiler refuses to let you treat it as anything in particular until you check. The check is the gate; nothing leaks past.


### Common Misconception


The common misconception is that `any` and `unknown` are different spellings of the same idea — both mean "I do not know."


They are not the same. `any` opts the value *out* of the type system: you can do anything with it, and the resulting expression is also `any`. That `any`-ness then propagates through downstream code, silently disabling type-checking wherever it lands. `unknown` opts the value *into* the type system as the top type: the compiler tracks it, refuses unsafe operations, and forces a narrowing step before the value can be used. The first is a hole; the second is a checkpoint. Use `unknown` for "parsed JSON, network response, user input." Reserve `any` for code that genuinely lives outside the type system, like a thin shim around a JavaScript library you have not yet annotated.


### Historical Sidebar: Why TypeScript Is Structurally Typed


Java, C#, and most older statically typed languages are *nominally* typed: two types are compatible only if they declare a name relationship (one extends the other, one implements the other's interface). If you have `class Point { x: number; y: number }` and `class Pixel { x: number; y: number }`, they are incompatible in Java even though their shapes are identical, because they do not share a name.


TypeScript is *structurally* typed: two types are compatible if their shapes are compatible, regardless of name. The same `Point` and `Pixel` would be interchangeable. This was the right call for JavaScript. Pre-TypeScript JavaScript was a culture of object literals: every API consumed plain objects, every library produced them, and nobody declared interfaces. Forcing names onto that ecosystem would have made TypeScript adoption painful. Instead, Anders Hejlsberg's team made shape the contract. You can pass any object with `{x: number; y: number}` to anything expecting `Point`. The migration story became: keep your JavaScript; add `interface Point` declarations on the side; let the structural check make them match. Adoption was massive precisely because structural typing fit the language it was retrofitting.


The cost is that you can pass a `User` to a function expecting `Account` if both happen to have an `id: string` and `name: string`, even though semantically they are different things. Library authors who care use *branded types* (Chapter 5) to make two structurally identical types nominally incompatible: `type UserId = string &#x26; { readonly _brand: 'UserId' }`. The brand is a phantom property the runtime never sees but the type system enforces. It is the structural workaround for occasionally wanting nominal typing — a hat tip from TypeScript's design that the cost of structural typing is real, even if its benefits dominate.


### Arrays and Tuples


```
let nums: number[];
let nums2: Array&#x3C;number>;     // equivalent

let pair: [number, string];   // tuple: exactly two elements, those types
let triple: [number, string, boolean];

let readonlyNums: readonly number[];
let constPair: readonly [number, string];
```


Tuple types are heterogeneous fixed-length arrays. They are useful when you have a function returning multiple values (`[width, height]`) and you want each position's type to be tracked.


`readonly` modifies the type to prevent mutation. `readonly number[]` does not have `push`, `pop`, `splice`, etc. This is a compile-time guarantee only (the underlying value is still a regular array at runtime), but it prevents accidental mutation in code paths that are supposed to be pure.


### Object Types


```
type User = {
  id: string;
  email: string;
  name: string;
  age?: number;           // optional
  readonly createdAt: Date; // readonly: can't reassign after construction
};

// Index signatures
type Dict = {
  [key: string]: number;
};

const counts: Dict = { a: 1, b: 2 };
counts.c = 3;          // OK
console.log(counts.x); // type is number, but runtime value is undefined
```


Note the gotcha with index signatures: TypeScript types `counts.x` as `number` even though the runtime value is `undefined`. With `noUncheckedIndexedAccess: true` (Chapter 9), TypeScript correctly types it as `number | undefined`, forcing you to check.


### Interfaces vs Type Aliases


Two ways to name an object type:


```
interface User {
  id: string;
  email: string;
}

type User2 = {
  id: string;
  email: string;
};
```


For object types, they are nearly interchangeable. The differences:


- Interfaces support **declaration merging**: two same-named interface declarations in the same scope automatically merge their members. (`declare module` is a separate mechanism for module augmentation, often used together with merging.) Type aliases are sealed.
- Interfaces support `extends`. Types use intersection (`&#x26;`) instead.
- Type aliases can be any type (union, primitive, function), not just object shapes.


In 2026 practice: use `interface` for object-shaped public APIs; use `type` for unions, intersections, and complex expressions. Most teams allow both and stop worrying about the difference.


## 6.2 Literal Types


A literal type is a type with exactly one value:


```
let mode: 'light' | 'dark';
mode = 'light';   // OK
mode = 'dark';    // OK
mode = 'blue';    // Error: not assignable to '"light" | "dark"'

const exactly42: 42 = 42;

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
```


Literal types are the foundation of finite-state modeling in TypeScript. Instead of representing modes as strings (where anything could leak in), you use a union of literal types that restricts the value to exactly the allowed options.


```
function setMode(mode: 'light' | 'dark'): void { ... }
setMode('light');     // OK
setMode('blue');      // Error at compile time
```


This single feature catches a huge class of bugs: typos in mode strings, stale references to modes that no longer exist, unhandled modes that some code forgot.


### Definition: Literal Type


A **literal type** is a type whose set of allowed values contains exactly one value of a primitive type: a specific string (`'GET'`), a specific number (`200`), a specific bigint (`42n`), `true`, or `false`. A union of literal types (`'GET' | 'POST' | 'PUT'`) is the standard way to model "one of a finite set of values" in TypeScript.


In plain language: `'GET'` is both a string value at runtime and, when used as a type, the type with that single string as its only inhabitant. The type system lets you talk about exact values, not just "any string" or "any number." That is the basis of finite-state modeling in TypeScript.


### Common Misconception


The common misconception is that all `const` declarations preserve literal types, so `const settings = { mode: 'light' }` will make `settings.mode` the literal type `'light'`.


Watch what TypeScript actually does here. For a `const` binding to a *primitive*, yes — `const mode = 'light'` infers `mode` as `'light'`. But object literals are mutable: you can reassign `settings.mode = 'dark'` later. Because the property could change, TypeScript widens object-literal *property* types to the base type (`string`, `number`) by default — even when the surrounding binding is `const`. That is why `const settings = { mode: 'light' }` infers `settings.mode` as `string`, not `'light'`. To preserve the literal, you have to either narrow at the type level (`{ mode: 'light' | 'dark' }`), or freeze the object with `as const`, which both narrows every property to its literal value and marks every property `readonly`.


### `as const`


By default, TypeScript widens variable types in some contexts. A bare `let` widens (`let x = 'hello'` is `string`, not `'hello'`); a `const` on a primitive preserves the literal type. Object-literal *properties*, however, widen by default even under `const`, because the object itself is mutable. The `as const` assertion prevents widening in both cases:


```
const mode = 'light';                       // mode: 'light'   (const preserves literal type)
const mode2 = 'light' as const;             // mode2: 'light'  (same; `as const` is redundant here)

const settings = { mode: 'light', count: 5 };
//                          ^^^^^^ -> string  (object-literal properties widen by default)
const settings2 = { mode: 'light', count: 5 } as const;
//                          ^^^^^^ -> 'light'; count: 5; whole thing is readonly
```


`as const` is invaluable when you want literal types in nested data. The most common use: extracting valid options from an array.


```
const COLORS = ['red', 'green', 'blue'] as const;
type Color = typeof COLORS[number];   // 'red' | 'green' | 'blue'
```


Without `as const`, `COLORS` would be `string[]` and `Color` would be `string`. With `as const`, `COLORS` is a tuple of three literal types, and `typeof COLORS[number]` extracts the union.


### `satisfies`: The Third Tool After `as` and `:`


TypeScript 4.9 added the `satisfies` operator. By 2026 it is mainstream — Matt Pocock's "use satisfies, not as" rule has become standard advice in code review. There are now three ways to attach a type to a value, and the choice matters.


```
// Option 1: type annotation (`: T`) — widest, throws away literal information
const palette1: Record&#x3C;string, string> = {
  primary: '#0066ff',
  secondary: '#cc3300',
};
palette1.primary.toUpperCase();   // OK; primary is just `string`
// palette1.tertiary;             // OK at type level — Record allows any key

// Option 2: assertion (`as T`) — most dangerous, no checking on the way in
const palette2 = {
  primary: '#0066ff',
} as Record&#x3C;string, string>;
// type system trusts you, never verifies the object actually conforms

// Option 3: satisfies — checks conformance, preserves the actual type
const palette3 = {
  primary: '#0066ff',
  secondary: '#cc3300',
} satisfies Record&#x3C;string, string>;
palette3.primary.toUpperCase();   // OK
// palette3.tertiary;             // Error — key was never defined
```


The mental model: `: T` says "treat this as T, forget what it was." `as T` says "trust me, it's T." `satisfies T` says "check that it conforms to T, but keep the precise type you actually have." That third one is what you want for configuration objects, route tables, and any place you want both compile-time checking against a contract *and* literal-type inference downstream.


The classic use case is a discriminated-union-shaped config:


```
type Handler =
  | { kind: 'sync'; run: (req: Request) => Response }
  | { kind: 'async'; run: (req: Request) => Promise&#x3C;Response> };

const handlers = {
  health: { kind: 'sync', run: () => new Response('ok') },
  search: { kind: 'async', run: async (req) => fetch('https://...') },
} satisfies Record&#x3C;string, Handler>;

// handlers.search is still inferred as the precise async variant —
// TypeScript knows .run returns Promise&#x3C;Response>, not Response | Promise&#x3C;Response>.
```


With `: Record&#x3C;string, Handler>` you would lose that precision: `handlers.search.run`'s return type would collapse to `Response | Promise&#x3C;Response>`. With `as`, the conformance check would not run at all — typos in `kind` would slip through. `satisfies` gives both.


## 6.3 Union and Intersection Types


Unions: "this OR that."


```
type Id = string | number;
type Maybe&#x3C;T> = T | null | undefined;

function format(id: Id): string {
  if (typeof id === 'string') return id;
  return id.toFixed(2);
}
```


Intersections: "this AND that."


```
type WithId = { id: string };
type WithTimestamp = { createdAt: Date };
type Entity = WithId &#x26; WithTimestamp;
// Entity has both: { id: string; createdAt: Date }

const e: Entity = { id: 'e1', createdAt: new Date() };  // OK
```


Intersections combine multiple object shapes. They are useful for adding properties to an existing type, expressing "this thing has all of these capabilities," or composing mixins.


### Discriminated Unions: The Most Useful TS Pattern


A **discriminated union** is a union of object types, each with a shared field (the "discriminator") whose value distinguishes which variant of the union is in play.


```
type LoadingState = { kind: 'loading' };
type SuccessState = { kind: 'success'; data: User[] };
type ErrorState = { kind: 'error'; message: string };

type State = LoadingState | SuccessState | ErrorState;

function render(state: State): string {
  if (state.kind === 'loading') {
    return 'Loading...';
  } else if (state.kind === 'success') {
    return `Loaded ${state.data.length} users`;  // state is narrowed to SuccessState; .data is available
  } else {
    return `Error: ${state.message}`;             // state is narrowed to ErrorState
  }
}
```


Notice: inside each branch, TypeScript automatically narrows `state` to the specific variant. You can access `state.data` only inside the `success` branch; outside it, that field is not known to exist.


The discriminator is conventionally named `kind`, `type`, or `tag`. The convention does not matter to TypeScript; only the fact that all variants share a field with literal-typed values matters.


Discriminated unions are the standard 2026 way to model "this thing has multiple shapes." They replace older patterns like "use null to mean missing" or "use a generic data field that might or might not have content." Examples in real code:


- **API responses**: `{ kind: 'ok'; data: T } | { kind: 'error'; message: string }`.
- **React state**: `{ status: 'idle' } | { status: 'loading' } | { status: 'success'; result: T }`.
- **Database events**: `{ event: 'insert'; row: T } | { event: 'update'; row: T; oldRow: T } | { event: 'delete'; oldRow: T }`.
- **Domain events**: `{ type: 'UserSignedUp'; user: User } | { type: 'UserLoggedIn'; userId: string } | { type: 'UserLoggedOut' }`.


The pattern compounds: a union of unions, narrowed step by step, lets you express complex state machines with full type safety.


### Definition: Discriminated Union


A **discriminated union** (also called a *tagged* union) is a union of object types in which every variant carries a property of literal type — the *discriminant* — whose value uniquely identifies which variant a given value belongs to. TypeScript narrows the union to a single variant inside any code path that has tested the discriminant.


In plain language: every variant wears a name tag that says which variant it is. The compiler reads the tag, then knows which fields it can trust. There is no inheritance, no abstract base class, no runtime type tag system — just an object literal with a `kind` (or `type`, or `status`) field whose value comes from a small, fixed set.


### Common Misconception


A common misconception is that discriminated unions are "expensive" or "complex." They are neither. They compile to plain JavaScript that uses string comparison (`state.kind === 'loading'`). The TypeScript benefit is checking-time only. Compared to inheritance hierarchies or visitor patterns from other languages, discriminated unions are usually shorter and easier to read.


### Worked Example: A Typed API Response With Full Exhaustiveness


A common Verdant pattern: a React hook that fetches data and returns one of four states. Watch what TypeScript does here. The naive version uses optional fields:


```
// Naive: optional fields everywhere
type FetchState&#x3C;T> = {
  isLoading: boolean;
  data?: T;
  error?: Error;
};

function render(state: FetchState&#x3C;User>): string {
  if (state.isLoading) return 'Loading…';
  if (state.error) return `Error: ${state.error.message}`;
  return `Loaded: ${state.data.name}`;
  //                     ^^^^^^ Error: 'state.data' is possibly 'undefined'.
}
```


The compiler is right. Nothing in `FetchState`'s definition says that "not loading and no error" implies `data` is defined. The flags and the data are independent, which means every consumer has to remember the implicit invariant `if (!isLoading &#x26;&#x26; !error) data is defined`. That invariant lives in the team's head, not in the type system. Marcus has seen this exact bug ship three times.


The discriminated-union version pulls the invariant into the type:


```
type FetchState&#x3C;T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

function assertNever(x: never): never {
  throw new Error(`Unhandled state: ${JSON.stringify(x)}`);
}

function render&#x3C;T>(state: FetchState&#x3C;T>, formatData: (d: T) => string): string {
  switch (state.status) {
    case 'idle':
      return 'Ready';
    case 'loading':
      return 'Loading…';
    case 'success':
      return formatData(state.data);      // state.data: T, no `?`
    case 'error':
      return `Error: ${state.error.message}`;
    default:
      return assertNever(state);          // exhaustiveness check
  }
}
```


Three things happened. First, the `data` field exists only inside the `success` branch — there is no way to read `state.data` without first checking the discriminant. Second, the `error` field exists only inside the `error` branch — same protection. Third, the `default` branch's `assertNever(state)` line *would not compile* if any case were missing, because `state` in the default would no longer narrow to `never`. The compiler is now enforcing the invariant Marcus's team used to enforce by code review.


Now extend the union. Add a fifth state: `'stale'` (data is loaded but a refetch is in progress).


```
type FetchState&#x3C;T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }
  | { status: 'stale'; data: T };   // NEW
```


Run `tsc --noEmit`. Every `render`-like function in the codebase that switches on `state.status` now fails to compile: in the `default` branch, `state` narrows to `{ status: 'stale'; data: T }` instead of `never`, so the `assertNever(state)` call is rejected. The compiler hands you a list of every place that needs the new case. Verdant's team uses this loop weekly — add a state, run the compiler, fix every flagged site, ship.


This is why discriminated unions plus exhaustiveness is the most leveraged pattern in production TypeScript. The wrong solution (optional fields) lets bugs through; the better solution (tagged variants + assertNever) turns "did we handle every case?" from a code-review question into a deterministic compiler check.


## 6.4 Narrowing


Narrowing is how TypeScript figures out a more specific type from a broader one based on the code's flow.


There are five narrowing mechanisms you will use day to day: `typeof`, `instanceof`, equality, `in`, and custom type predicates. We will go through them one at a time, then talk about what they cannot do.


### `typeof` Narrowing


```
function format(value: string | number): string {
  if (typeof value === 'string') {
    return value.toUpperCase();  // narrowed to string
  }
  return value.toFixed(2);        // narrowed to number
}
```


### `instanceof` Narrowing


```
function format(value: Date | string): string {
  if (value instanceof Date) {
    return value.toISOString();   // narrowed to Date
  }
  return value;                    // narrowed to string
}
```


### Equality Narrowing


```
function process(value: string | null) {
  if (value === null) {
    return 'no value';
  }
  return value.toUpperCase();      // narrowed to string
}

function check(x: string | number, y: string | boolean) {
  if (x === y) {
    // both are narrowed to string (only type both can have)
    console.log(x.toUpperCase());
    console.log(y.toUpperCase());
  }
}
```


### `in` Narrowing


```
type Fish = { swim(): void };
type Bird = { fly(): void };

function move(animal: Fish | Bird) {
  if ('swim' in animal) {
    animal.swim();   // narrowed to Fish
  } else {
    animal.fly();    // narrowed to Bird
  }
}
```


### Custom Type Guards


When the built-in narrowing is not enough, you write a custom type guard: a function whose return type is `arg is SomeType`.


```
type Cat = { meow(): void; whiskers: number };
type Dog = { bark(): void; tail: 'wagging' | 'still' };

function isCat(animal: Cat | Dog): animal is Cat {
  return 'meow' in animal;
}

function pet(animal: Cat | Dog) {
  if (isCat(animal)) {
    animal.meow();              // narrowed to Cat
    console.log(animal.whiskers);
  } else {
    animal.bark();              // narrowed to Dog
  }
}
```


The return type `animal is Cat` is a "type predicate." It tells TypeScript that when the function returns `true`, the argument can be narrowed to `Cat` in the calling code. Use type predicates sparingly; in most cases, `in` or discriminator-based narrowing is simpler.


### Exhaustiveness Checking with `never`


The `never` type is "the type that has no values." It is what TypeScript infers in the branches that "cannot happen." You can use this for exhaustiveness checks on discriminated unions:


```
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'rectangle'; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle': return Math.PI * shape.radius ** 2;
    case 'square': return shape.side ** 2;
    case 'rectangle': return shape.width * shape.height;
    default:
      const _exhaustive: never = shape;
      throw new Error(`Unhandled shape: ${_exhaustive}`);
  }
}
```


If you later add a fourth shape (`triangle`) to the union, the `default` branch's `_exhaustive: never = shape` line fails: `shape` is now `{ kind: 'triangle'; ... }` which is not assignable to `never`. TypeScript points you at the missing case. You add it and the code compiles again.


This is one of the most leveraged patterns in production TypeScript. It turns "add a case to the union, then go find and fix everywhere that needs to handle it" into "add a case to the union; the compiler tells you everywhere that needs to handle it." Marcus's team at Verdant uses this in every state machine.


### Definition: Narrowing


**Narrowing** is the type-checker's process of refining a value's type within a code path based on conditional checks. A value declared as `string | number` becomes just `string` inside a branch where `typeof value === 'string'` is true. TypeScript supports several narrowing forms: `typeof`, `instanceof`, equality, `in` operator, and custom type guards.


In plain language: you do not have to constantly cast values to make TypeScript happy. The type-checker watches the conditional logic and tracks which type each branch deals with. Write idiomatic JavaScript checks; TypeScript adjusts the types accordingly.


### Common Misconception


A common misconception is that custom type predicates (the `arg is T` return type) actually *check* the type at runtime, the way Zod or io-ts does.


They do not. A predicate function is a *promise* you make to the compiler: "trust me, if I return `true`, this value really is a `T`." TypeScript narrows the type based on your promise but never verifies the runtime check matches. Watch what happens here:


```
function isUser(x: unknown): x is User {
  return true;   // lying to the compiler
}

const x: unknown = 'not a user';
if (isUser(x)) {
  console.log(x.name.toUpperCase());   // type-checks fine, throws at runtime
}
```


The compiler trusts the predicate; the runtime cannot. This is why custom type predicates should be reserved for cases where the runtime check is genuinely there and genuinely correct (`return typeof x === 'object' &#x26;&#x26; x !== null &#x26;&#x26; 'id' in x &#x26;&#x26; typeof (x as any).id === 'string'`), or — better — for cases where you have a full schema validator (Chapter 28) and the predicate is the validator's success branch. Hand-rolled predicates are a known footgun. If the predicate says one thing and the body checks another, the type system has been told a lie, and lies eventually show up in production.


### Worked Example: Narrowing Through a Real Helena Validator


Helena's Crucible library has a `parseUnknown` function that accepts an `unknown` (a parsed-but-not-validated JSON value) and returns a tagged result. Watch the narrowing flow:


```
type ParseResult&#x3C;T> =
  | { ok: true; value: T }
  | { ok: false; path: string; reason: string };

function parseString(value: unknown, path = '$'): ParseResult&#x3C;string> {
  if (typeof value !== 'string') {                            // (1) typeof
    return { ok: false, path, reason: `expected string, got ${typeof value}` };
  }
  // value: string from here on
  return { ok: true, value };
}

function parseDate(value: unknown, path = '$'): ParseResult&#x3C;Date> {
  if (value instanceof Date) {                                // (2) instanceof
    return { ok: true, value };
  }
  if (typeof value === 'string') {                            // (1) typeof again
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {                     // (3) equality
      return { ok: false, path, reason: 'invalid date string' };
    }
    return { ok: true, value: parsed };
  }
  return { ok: false, path, reason: 'expected Date or ISO string' };
}

type Reffable = { ref: string };
type Inline&#x3C;T> = { value: T };

function dereference&#x3C;T>(
  node: Reffable | Inline&#x3C;T>,
  store: Map&#x3C;string, T>,
  path = '$'
): ParseResult&#x3C;T> {
  if ('ref' in node) {                                        // (4) `in` operator
    const target = store.get(node.ref);
    return target !== undefined
      ? { ok: true, value: target }
      : { ok: false, path, reason: `unresolved ref: ${node.ref}` };
  }
  return { ok: true, value: node.value };                     // node narrowed to Inline&#x3C;T>
}

function isParseResult&#x3C;T>(x: unknown): x is ParseResult&#x3C;T> {  // (5) custom predicate
  return (
    typeof x === 'object' &#x26;&#x26;
    x !== null &#x26;&#x26;
    'ok' in x &#x26;&#x26;
    typeof (x as { ok: unknown }).ok === 'boolean'
  );
}
```


Five mechanisms, one validator. The compiler narrows after every check; the runtime checks match the narrowing. Helena's review rule: every `unknown` should be narrowed by exactly one of these five mechanisms, and the runtime check should be visibly the same shape as the type-level claim. If the two diverge, the predicate is lying and the code will misbehave at runtime.


## 6.5 Marcus's Verdant State Machine


The Verdant invoicing system has six states. Marcus modeled them as a discriminated union early in the TypeScript migration:


```
type InvoiceState =
  | { status: 'draft'; createdAt: Date }
  | { status: 'sent'; sentAt: Date; recipient: string }
  | { status: 'paid'; sentAt: Date; recipient: string; paidAt: Date; amountReceived: number }
  | { status: 'overdue'; sentAt: Date; recipient: string; dueAt: Date }
  | { status: 'disputed'; sentAt: Date; recipient: string; disputeReason: string; disputedAt: Date }
  | { status: 'void'; voidedAt: Date; reason: string };

function summarize(invoice: InvoiceState): string {
  switch (invoice.status) {
    case 'draft':
      return `Draft from ${invoice.createdAt.toLocaleDateString()}`;
    case 'sent':
      return `Sent to ${invoice.recipient} on ${invoice.sentAt.toLocaleDateString()}`;
    case 'paid':
      return `Paid:
      $$
      {invoice.amountReceived}`;
    case 'overdue':
      return `Overdue (due ${invoice.dueAt.toLocaleDateString()})`;
    case 'disputed':
      return `Disputed: ${invoice.disputeReason}`;
    case 'void':
      return `Voided: ${invoice.reason}`;
    default:
      const _: never = invoice;
      throw new Error(`Unhandled invoice state`);
  }
}
```


The benefit: when the team added a seventh state (`refunded`) in early 2024, the compiler flagged 43 places in the codebase that had switches over `invoice.status`. The team fixed each one. The change shipped in two days. Without exhaustiveness checking, the same change would have taken weeks of bug-hunting in production.


### Failure-Case Mini-Post-Mortem: The Day the Exhaustiveness Check Quietly Stopped Working


An internal team Marcus consulted with — a fintech outfit running a discriminated-union-heavy ledger — pushed a refactor in autumn 2025 that introduced a subtle regression. Their `LedgerEvent` union grew a new variant, `'reversal'`, and the team dutifully added a case to every switch. Or so they thought. Three weeks later, an on-call engineer noticed reversal events showing up in a "uncategorized" bucket in the analytics dashboard. The branch that should have handled them was reached at runtime, but the code path silently returned `null`.


The root cause was one line: someone had introduced a `// @ts-expect-error` comment several months earlier to silence an unrelated complaint, and the `assertNever` line directly below it had inherited the suppression when the file was reformatted. The compiler had been screaming about the missing case ever since `'reversal'` landed; the suppression had been swallowing the scream. Nobody had read the warning because there was no warning to read — the type system's complaint was deleted before it left the compiler.


Two fixes landed. First, the team migrated all `assertNever` calls to a helper that *also* logged at runtime: `function assertNever(x: never): never { console.error('UNHANDLED', x); throw new Error(...); }`. The runtime log meant that even if the compile-time check were ever silenced, the bug would surface within minutes of the first reversal event. Second, they wrote a one-line ESLint rule that forbids `@ts-expect-error` within five lines of an `assertNever` call. Both fixes are belt-and-suspenders responses to the same lesson: exhaustiveness checking is only as strong as the compiler errors you let through. Suppressions are landmines.


### Common Misconception (and a Word on `assertNever`)


A common idiom is to extract the exhaustiveness check into a helper:


```
function assertNever(x: never): never {
  throw new Error(`Unexpected value: ${JSON.stringify(x)}`);
}

function summarize(invoice: InvoiceState): string {
  switch (invoice.status) {
    case 'draft': return ...;
    // ...
    default: return assertNever(invoice);
  }
}
```


This is fine. Some teams prefer the inline version (`const _: never = invoice; throw new Error(...)`). Both work. The helper is slightly more discoverable in code search.


The misconception is to skip the exhaustiveness check entirely ("the switch handles all cases I care about; if a new case is added, the default branch will catch it at runtime"). This works but loses TypeScript's compile-time leverage. The whole point is to find unhandled cases before they ship. With `never` exhaustiveness, you find them at compile time; without, you find them in production.


## 6.6 Helena's Library: Type-First Schema Design


Helena's Crucible library uses discriminated unions everywhere. The core schema type is:


```
type Schema =
  | { kind: 'string'; minLength?: number; maxLength?: number; pattern?: RegExp }
  | { kind: 'number'; min?: number; max?: number; int?: boolean }
  | { kind: 'boolean' }
  | { kind: 'null' }
  | { kind: 'array'; items: Schema }
  | { kind: 'object'; fields: Record&#x3C;string, Schema>; strict?: boolean }
  | { kind: 'union'; options: Schema[] }
  | { kind: 'intersection'; parts: Schema[] };
```


Every schema operation (validate, format, hash) walks this union. Helena's `validate` function:


```
function validate(schema: Schema, value: unknown): Result {
  switch (schema.kind) {
    case 'string': return validateString(schema, value);
    case 'number': return validateNumber(schema, value);
    case 'boolean': return validateBoolean(schema, value);
    case 'null': return validateNull(schema, value);
    case 'array': return validateArray(schema, value);
    case 'object': return validateObject(schema, value);
    case 'union': return validateUnion(schema, value);
    case 'intersection': return validateIntersection(schema, value);
    default: const _: never = schema; throw new Error('unhandled');
  }
}
```


When Helena added a `'literal'` kind to the union (for Zod-style `z.literal(42)`), the compiler showed her every function that needed updating. She fixed them in one sitting. The release ship was clean.


This is what Helena means when she says "TypeScript is a design tool." The union type is the design. The exhaustiveness check is the design's enforcement. Code follows from the design.


### AI Collaboration Sidebar: Prompt-Comparison


Marcus asked an LLM: "Add a `'cancelled'` state to InvoiceState." Two prompts, two outcomes.


**Prompt A:** "Add a cancelled state."


Response: The LLM added `| { status: 'cancelled'; cancelledAt: Date }` to the union. It then went and added a `case 'cancelled':` to `summarize`. So far so good.


But it missed five other functions that switched over `invoice.status`. The LLM had no way to find them (its context was the file you showed it; not the codebase). Marcus's review caught the missing five through exhaustiveness errors (every other function failed to type-check).


**Prompt B:** "Add a cancelled state to InvoiceState. Then list every function in the codebase that switches over `invoice.status` and remind me to handle the new state in each."


Response: The LLM produced the same edit to `InvoiceState`, then asked for the codebase contents to list affected functions. Marcus pasted them. The LLM found six (the five Marcus knew about plus one he had forgotten). It produced edits for each.


The lesson: TypeScript's exhaustiveness check is the safety net. Even with prompt A, Marcus did not ship the bug; the compiler caught it. With prompt B, the LLM walked the changes more thoroughly upfront. Both workflows produce correct code; prompt B is faster (the missing cases are found before compile, not at compile). Either way, exhaustiveness is the mechanism that turns the "did the LLM miss something?" question into a deterministic check.


## 6.X Exercises


### Concept Check


**Q1.** What is the difference between `null` and `undefined` in TypeScript's type system?


**Answer:** They are distinct types. `null` has only the value `null`; `undefined` has only the value `undefined`. With `strictNullChecks: true`, neither is assignable to other types; you must explicitly union (`string | null`). The two are not interchangeable in type signatures: `function f(x: string | null)` does not accept `undefined`. In practice, modern code picks one (usually `undefined`) and normalizes at boundaries.


**Q2.** Write a discriminated union for a "request result" that is either successful (with data) or a failure (with an error message), and write a function that handles both cases. Use exhaustiveness checking.


**Answer:**


```
type Result&#x3C;T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

function unwrap&#x3C;T>(r: Result&#x3C;T>): T {
  switch (r.ok) {
    case true: return r.data;
    case false: throw new Error(r.error);
    default: const _: never = r; throw new Error('unreachable');
  }
}
```


The boolean discriminator works the same way as a string discriminator. TypeScript narrows based on the literal `true`/`false` values.


**Q3.** What does `as const` do, and when do you need it?


**Answer:** `as const` tells TypeScript not to widen the type of a literal expression. Without it, `const obj = { mode: 'light' }` types `mode` as `string`; with it, `as const`, `mode` is `'light'` (the literal type), and the whole object is `readonly`. You need `as const` when you want literal types preserved in nested data structures, often to feed into union types or function parameters that expect specific values.


**Q4.** Explain how exhaustiveness checking with `never` works.


**Answer:** The `never` type is "no value." In a switch statement that handles every variant of a discriminated union, the `default` branch is statically unreachable (no value's discriminator matches no case). TypeScript narrows the switch's value to `never` in the default. Assigning to `const _: never = value` succeeds only if `value` is `never`. If you add a new variant to the union without adding a case to the switch, the default branch's `value` becomes the new variant's type (not `never`), and the assignment fails. This forces you to update every switch that needs the new case.


**Q5.** Why is `unknown` safer than `any`?


**Answer:** `any` disables type-checking for the value: you can do anything with it, and the results propagate as `any`. `unknown` is the type of "I do not know what this is yet"; TypeScript will not let you do anything with it until you narrow (typeof, instanceof, type guard). So an `unknown` value forces explicit handling at the use site, while an `any` value silently spreads.


**Q6.** Read this code. What is the type of `x` inside each branch?


```
function check(x: string | number | null) {
  if (x === null) {
    // (a)
  } else if (typeof x === 'string') {
    // (b)
  } else {
    // (c)
  }
}
```


**Answer:** (a) `null`. (b) `string`. (c) `number`. TypeScript narrows progressively: after the null check, `x` is `string | number`; after the typeof string check, it is `string`; in the else, only `number` remains.


### Application Problems


**Q1.** Define a discriminated union for HTTP response statuses (success, redirect, client error, server error). Each variant should have `statusCode: number` and variant-specific data. Write a function that categorizes a status code into one of these variants.


**AI-collaboration sub-question:** If the LLM uses a series of `if` chains instead of a switch, does it lose exhaustiveness? When does that matter?


**Answer:**


```
type HttpResult =
  | { kind: 'success'; statusCode: number; body: unknown }
  | { kind: 'redirect'; statusCode: number; location: string }
  | { kind: 'clientError'; statusCode: number; message: string }
  | { kind: 'serverError'; statusCode: number; message: string };

function categorize(code: number, body: unknown, headers: Record&#x3C;string, string>): HttpResult {
  if (code >= 200 &#x26;&#x26; code &#x3C; 300) return { kind: 'success', statusCode: code, body };
  if (code >= 300 &#x26;&#x26; code &#x3C; 400) return { kind: 'redirect', statusCode: code, location: headers.location ?? '' };
  if (code >= 400 &#x26;&#x26; code &#x3C; 500) return { kind: 'clientError', statusCode: code, message: String(body) };
  return { kind: 'serverError', statusCode: code, message: String(body) };
}
```


For the AI sub-question: a chain of `if`s does not directly use exhaustiveness; it relies on the `return` ensuring control flow. The final `return` (without conditional) acts as a catch-all. The chain is fine for *constructing* a union value from a non-union input (mapping input to output), because the output union variant is decided by the writer of the function, not by the compiler. Exhaustiveness matters when you are *consuming* a union — every variant must be handled, and if a new variant lands you want a compile error, not a silent fallthrough. The rule of thumb Marcus uses: `if`-chain to construct, `switch` + `assertNever` to consume.


**Q2.** Write a `safeJsonParse(text: string): { ok: true; value: unknown } | { ok: false; error: string }` function. Use a discriminated union for the result.


**AI-collaboration sub-question:** If the LLM types the value as `any`, what risk does that introduce?


**Answer:**


```
function safeJsonParse(text: string): { ok: true; value: unknown } | { ok: false; error: string } {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'unknown error' };
  }
}
```


For the AI sub-question: typing the value as `any` lets callers use it without narrowing, which spreads `any` through their code (Chapter 5). With `unknown`, the caller must validate the parsed value (typically with a schema library like Zod) before using it. The discipline forces validation; `any` waves it away.


**Q3.** A function takes a `string | string[]` and should return an array of strings (wrapping a single string in an array). Implement it with narrowing.


**Answer:**


```
function ensureArray(x: string | string[]): string[] {
  if (Array.isArray(x)) return x;
  return [x];
}
```


The narrowing uses `Array.isArray` (a built-in type guard).


**Q4.** Take Marcus's `InvoiceState` example and add an `outdated` state (the invoice is older than 6 months but not yet paid). Update the `summarize` function to handle it. What does TypeScript do if you forget to add the case?


**AI-collaboration sub-question:** If you ask the LLM to "add the outdated state" without specifying behavior, what is the risk it produces?


**Answer:**


```
type InvoiceState =
  | { status: 'draft'; createdAt: Date }
  // ... existing variants ...
  | { status: 'outdated'; sentAt: Date; recipient: string; ageInDays: number };

function summarize(invoice: InvoiceState): string {
  switch (invoice.status) {
    // ... existing cases ...
    case 'outdated':
      return `Outdated (${invoice.ageInDays} days old)`;
    default:
      const _: never = invoice;
      throw new Error('unhandled');
  }
}
```


If you forget the case, the default branch's `_: never = invoice` line fails: `invoice` is now `{status: 'outdated'; ...}`, not `never`. The error points you to the missing case.


For the AI sub-question: the LLM might omit the `summarize` update entirely (touching only the union type), might invent fields (`overdueDate` instead of `ageInDays`), or might add a case that loses information. Reviewing AI changes to discriminated unions: did it update every consumer? Are the fields right? Run `tsc --noEmit` to verify.


### Think Deeper


**Q1.** Discriminated unions are sometimes called "sum types" or "algebraic data types" in other languages (Rust, Haskell, OCaml). Why are they considered foundational in those languages but optional in TypeScript?


**Position:** TypeScript got the better deal here. By making discriminated unions a *pattern* in the existing union-type system rather than a first-class language feature, the language stayed small, stayed in the structural-typing tradition, and absorbed the use case without growing new syntax. The `kind` field is a convention, not a keyword; you can name it `type`, `tag`, `status`, or whatever fits the domain. That flexibility is a strength: ergonomics follow the codebase, not the language designer.


The opposing position is real and worth stating fairly. Rust's `enum` and Haskell's `data` give you exhaustiveness *by default* — the language won't compile a `match` that misses a case, full stop. In TypeScript, exhaustiveness is opt-in via `never`-assignment trickery, and a forgetful coder simply misses the protection. Rust users also get the discriminant for free; TypeScript users have to type it out. Net: the TypeScript approach trades a small amount of safety and ceremony for a large amount of flexibility. For a language whose entire mandate is to retrofit types onto an enormously varied ecosystem, that is the correct trade.


**Q2.** TypeScript's literal types let you express finite-state types without enums. Argue that this is cleaner than enums. Then argue enums are still useful.


**Position:** Literal-type unions are cleaner and the 2026 default. The reasons compound. Literal-type unions compose naturally with the rest of the type system — you can `extends` them, narrow them, build mapped types over them, and intersect them with object types, none of which is fluent with `enum`. They have zero runtime footprint. They serialize to and deserialize from JSON without conversion. They are the values themselves, not handles to values. Most teaching since 2022 (Pocock, Bahmutov, Total TypeScript) recommends literal-type unions for new code, and the recommendation has stuck.


The opposing position: `enum` declarations create a runtime object with reverse-mapped keys, which is useful for iteration (`Object.values(Mode)`) and for editor autocompletion (`Mode.Light` produces a dropdown). For very large value sets they group related constants in one place under one name. In tightly nominal codebases that emulate Java conventions, enums fit the culture better than ad-hoc unions. `const enum` is somewhere in between: compile-time-only, but with footguns around isolated-modules builds and ambient declarations.


Net: prefer literal-type unions; tolerate `enum` in code you inherited; almost never reach for `const enum` in new 2026 code unless you really need the inlining and accept the build-tool caveats.


**Q3.** Marcus's `InvoiceState` discriminated union encodes a state machine implicitly. Is this the right approach, or should the state machine be more explicit (a separate diagram, a state-machine library)?


**Position:** Use the implicit-in-types approach until you outgrow it; that crossover happens later than most people think. For 5–10 states with linear-ish transitions (Verdant's invoice flow, Helena's parser pipeline, almost every REST resource lifecycle), a discriminated union plus narrowing-by-status is *the* state machine. The valid transitions are encoded by which functions accept which input variants and produce which output variants. The compiler enforces the transitions. The whole machine fits on one screen and reads like ordinary domain code, not framework code.


The opposing position is that for genuinely complex workflows — 20+ states, parallel regions, hierarchical states, history, guards with side effects, transitions driven by external events — a library like XState earns its weight. XState gives you a visual editor, a declarative transition table, replay/debug tooling, and integrations with React and Vue that hide the boilerplate. Trying to encode all of that in raw discriminated unions produces type-juggling code that nobody can read.


The honest crossover line: when you find yourself writing helper functions whose purpose is to convert one variant of the union into another via more than one step, or when transitions need to compose with side effects (telemetry, timers, retries), graduate to a library. Until then, the type system is the machine.


## Chapter Summary


The four core TypeScript features for production code: literal types, unions and intersections, narrowing, discriminated unions with exhaustiveness checking. These cover ~70% of practical TypeScript. The other 30% (generics, conditional types, mapped types) we will cover in Chapters 7 and 8.


Literal types restrict a value to a specific set of allowed values. `as const` preserves literals through assignment. Unions express "this OR that"; intersections express "this AND that." Discriminated unions, the most-leveraged pattern, model finite states by giving each variant a shared discriminator field. Exhaustiveness checking with `never` ensures you handle every case.


Narrowing is TypeScript's flow-aware refinement of types based on conditional checks: `typeof`, `instanceof`, `in`, equality, and custom type guards. The type-checker watches conditional logic and adjusts types accordingly. You write idiomatic JavaScript checks; TypeScript adjusts.


Marcus's Verdant invoice state machine and Helena's Crucible schema type both rely on discriminated unions as the core modeling tool. Exhaustiveness checking turns "find every place this case is handled" into a compile-time question. The pattern compounds across codebases and is the workhorse of 2026 TypeScript.


Chapter 7 takes us into generics and inference: parameterized types, the inference rules, when generics help and when they hurt. Chapter 8 follows with type programming: conditional types, mapped types, template literal types, the more exotic features that library code lives in but application code only touches occasionally.

© Socratopia — socratopia.app← PreviousWhy TypeScript Won the JS WorldNext →Generics and Inference•*Helena's Crucible schema and Marcus's invoice state machine both fall out of the same pattern: a discriminator field plus exhaustiveness checking with never. Want to take an OR-soup type from your own codebase and try refactoring it into a discriminated union together?

Download FreeSocratopia · No reading required · No language barrier