# Chapter 7: Generics and Inference


Marcus's index card from Chapter 6 listed four core TypeScript features. Generics are number five: the feature that takes practical TypeScript from "good enough" to "actually leveraged." Generics let you write a function once that works with many types, with full type inference preserved. They are how `Array.prototype.map` knows that `[1, 2, 3].map(x => x * 2)` produces a `number[]` and not just an `unknown[]`. They are how Drizzle ORM (Chapter 26) gives you full type-safe query results without hand-writing types. They are how Hono RPC (Chapter 25) propagates types from server to client.


This chapter teaches generics from first principles and stops before the deep end. The deep end (conditional and mapped types) is Chapter 8. Most application code uses 30% of what generics can do; that 30% is enough to write almost everything you need. The other 70% is for library authors and we will visit it briefly so you can read it.


## 7.1 What Generics Are


A generic type is a type parameterized by another type. Consider this function:


```
function identity(x: unknown): unknown {
  return x;
}

const n = identity(5);     // n: unknown
n + 1;                      // Error: 'unknown' arithmetic
```


The function works, but it loses type information. The caller gets `unknown` back and must narrow before using.


Now the generic version:


```
function identity&#x3C;T>(x: T): T {
  return x;
}

const n = identity(5);     // n: number (T inferred as number)
const s = identity('hello'); // s: string
const arr = identity([1, 2, 3]); // arr: number[]
```


The `&#x3C;T>` declares a type parameter. The parameter `x: T` and return `: T` link the input type to the output type. When you call `identity(5)`, TypeScript infers `T = number`, so the return is `number`.


The type parameter is like a placeholder. It is filled in at the call site, automatically by inference, or explicitly:


```
const explicit = identity&#x3C;string>('hello');  // explicit T = string
```


### Definition: Generic Type


A **generic type** is a type or function declaration that takes one or more type parameters, written between angle brackets (`&#x3C;T>`), which can be referred to elsewhere in the declaration. A *generic function* parameterizes its argument and return types over those parameters; a *generic type alias or interface* parameterizes its shape. Type parameters are filled in at each use site, either explicitly (`identity&#x3C;number>(5)`) or by inference from arguments and context.


In plain language: a generic is a fill-in-the-blank declaration. You write the code once, with a placeholder where a type would go, and the compiler fills the placeholder anew at every call site based on what was actually passed in. The blank is *not* `unknown` or `any` — those throw type information away. The blank is `T`, which keeps the type alive across the function so the caller gets back what they put in.


### Common Misconception


A common misconception is that generics are about *code* reuse — that adding a `&#x3C;T>` to a function makes the function "more reusable."


That is half right. Generics enable a specific kind of reuse: reuse where the type relationship matters. `Array.prototype.map&#x3C;T, U>` is reusable because *the relationship between input element type and output element type* is what makes it work — the function preserves "for any T, given a `T => U`, produce a `U[]`." A version without generics would either be `(arr: any[], fn: (x: any) => any) => any[]` (no safety) or `(arr: unknown[], fn: (x: unknown) => unknown) => unknown[]` (callers must narrow everywhere). Neither is reusable in the practical sense, because the type information is dead at the boundary.


The misconception lands hardest when someone adds `&#x3C;T>` to a function that has no type relationship to preserve. A function like `function logAndReturn&#x3C;T>(x: T): T { console.log(x); return x; }` is genuinely generic — `T` flows through. But `function getUser&#x3C;T extends User>(id: string): T { return fetchUser(id) as T; }` is fake-generic: `T` exists only on the return side, the cast `as T` is the only thing linking input and output, and every realistic call passes the same `T = User`. The generic adds noise without adding leverage. Helena calls this "type-parameter inflation" and her review rule is: if you cannot point at the type relationship the generic captures, the generic should not be there.


## 7.2 Generic Functions in Practice


Generics show up wherever an operation preserves type information without depending on the specific type. The classic examples:


```
function first&#x3C;T>(arr: T[]): T | undefined {
  return arr[0];
}
const fn = first([1, 2, 3]);   // number | undefined
const fs = first(['a', 'b']);  // string | undefined

function pair&#x3C;A, B>(a: A, b: B): [A, B] {
  return [a, b];
}
const p = pair('x', 5);  // [string, number]

function map&#x3C;T, U>(arr: T[], fn: (item: T) => U): U[] {
  const result: U[] = [];
  for (const item of arr) result.push(fn(item));
  return result;
}
const doubled = map([1, 2, 3], x => x * 2);  // number[]
const lengths = map(['a', 'bb', 'ccc'], s => s.length);  // number[]
```


In `map`, two type parameters are inferred: `T` (the input element type) from the array, and `U` (the output element type) from the function's return type. The whole chain is type-safe.


### Generic Constraints


You can constrain a type parameter to a subset of types:


```
function longest&#x3C;T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

longest('hello', 'world');       // OK: strings have .length
longest([1, 2], [1, 2, 3]);      // OK: arrays have .length
longest(5, 10);                  // Error: number doesn't have .length
```


`T extends { length: number }` says "T must be a type with a numeric `length` property." Inside the function, you can access `.length` on `T`-typed values. Outside, calls with types lacking `length` are rejected.


Constraints are useful when:


- Your function does something to the value (read a property, call a method) and you need TypeScript to know the value has that capability.
- You want to restrict the input to a sensible subset (e.g., a `function getId&#x3C;T extends { id: string }>(x: T): string`).


### Definition: Generic Constraint


A **generic constraint**, written `&#x3C;T extends U>`, restricts the set of types `T` is allowed to take to those assignable to `U`. Inside the body of the declaration, `T` is treated as a subtype of `U` — operations valid on `U` are valid on `T`, and `T` retains any additional structure the caller actually passed.


In plain language: a constraint is the gate between "this generic accepts anything" and "this generic accepts anything *with these capabilities*." Without a constraint, the body cannot read `.length`, cannot call methods, cannot do property access on `T`-typed values — the compiler refuses, because some `T` might not have those operations. With `&#x3C;T extends { length: number }>`, the gate opens for `.length` but not for `.name`. The constraint is what makes the generic *do* anything other than pass values through.


### Common Misconception


A common misconception is that `&#x3C;T extends User>` means "T *is* User." It does not. `T extends User` means "T is a subtype of User" — which means T might be `User`, but it might also be `User &#x26; { isAdmin: true }`, or `AdminUser` (where `AdminUser extends User`), or any specific instance shape that happens to satisfy `User`'s contract. Watch what TypeScript does here:


```
function getId&#x3C;T extends { id: string }>(x: T): T {
  return x;
}

const u = { id: 'u_1', name: 'Marcus', isAdmin: true };
const back = getId(u);   // back: { id: string; name: string; isAdmin: true }
//                                  ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
//                                  T inferred as the *full* shape of u
```


If `T` were merely `User`, the `name` and `isAdmin` properties would be stripped from the return type. Because `T` is a *type variable* constrained by `User`, the inferred `T` keeps the full shape the caller passed. This is the entire point of using a generic instead of `function getId(x: User): User` — you preserve the caller's precise type all the way through. Beginners often write `T extends User` thinking they are restricting to `User`; what they are really doing is *opening* the function to any subtype while keeping the extra fields visible to callers.


### Default Type Parameters


```
type ApiResult&#x3C;T = unknown> = {
  ok: true;
  data: T;
} | {
  ok: false;
  error: string;
};

const r1: ApiResult = { ok: true, data: 'whatever' };  // T defaults to unknown
const r2: ApiResult&#x3C;User> = { ok: true, data: someUser }; // T explicit
```


Default type parameters are useful when callers usually do not care about the type but you want to allow them to specify it.


## 7.3 Generic Interfaces and Type Aliases


Generics work the same way for types as for functions:


```
interface Container&#x3C;T> {
  value: T;
  getValue(): T;
  setValue(v: T): void;
}

class StringContainer implements Container&#x3C;string> {
  value: string = '';
  getValue() { return this.value; }
  setValue(v: string) { this.value = v; }
}

type Pair&#x3C;A, B> = { first: A; second: B };

const p: Pair&#x3C;string, number> = { first: 'x', second: 5 };
```


Generic interfaces and types let you describe shapes parameterized by element types. Standard library examples: `Array&#x3C;T>`, `Promise&#x3C;T>`, `Map&#x3C;K, V>`, `Set&#x3C;T>`, `Record&#x3C;K, V>`.


### `Record`, `Partial`, `Required`, `Pick`, `Omit`


TypeScript ships several utility types built from generics:


```
// Record&#x3C;K, V>: object with keys of type K and values of type V
type CountByName = Record&#x3C;string, number>;
const counts: CountByName = { alice: 1, bob: 2 };

// Partial&#x3C;T>: all fields optional
type User = { id: string; name: string; age: number };
type UserUpdate = Partial&#x3C;User>;  // { id?: string; name?: string; age?: number }

// Required&#x3C;T>: all fields required (inverse of Partial)
type StrictUser = Required&#x3C;Partial&#x3C;User>>;  // back to User

// Pick&#x3C;T, K>: subset by keys
type UserSummary = Pick&#x3C;User, 'id' | 'name'>;  // { id: string; name: string }

// Omit&#x3C;T, K>: complement of Pick
type UserNoId = Omit&#x3C;User, 'id'>;  // { name: string; age: number }
```


These utility types are essential. You will use them constantly. They are implemented using mapped types, which we will see in Chapter 8.


## 7.4 The Inference Rules: How TypeScript Decides What `T` Is


TypeScript infers generic type parameters at each call site. The rules are mostly intuitive but worth understanding for the cases where inference produces unexpected results.


### Rule 1: Forward Inference from Arguments


```
function identity&#x3C;T>(x: T): T { return x; }

const a = identity(5);          // T = 5 (literal) -> widened to number for `const`
const b = identity('hello');    // T = 'hello' -> widened to string
const c = identity([1, 2, 3]); // T = number[]
```


The argument's type drives the inference.


### Rule 2: Widening to Avoid Over-Specific Inference


TypeScript widens literal types in inference contexts by default. For `const c = identity(5)`, `T` is inferred as `number`, not `5`. To preserve the literal `T = 5`, you have two opt-outs: either pass `5 as const` at the call site (`identity(5 as const)`), or declare the type parameter with the `const` modifier (`function identity&#x3C;const T>(x: T): T`). Both routes are shown below:


```
const exact = identity(5 as const);  // T = 5
const exact2 = identity&#x3C;5>(5);        // T = 5
```


TypeScript 5.0 added `const` type parameters that opt into narrow inference:


```
function identity&#x3C;const T>(x: T): T { return x; }

const a = identity(5);              // T = 5 (const parameter preserves literal)
const b = identity('hello');         // T = 'hello'
const c = identity([1, 2, 3]);       // T = readonly [1, 2, 3]
```


`const T` is useful when you want to preserve literal types through the call, common in builder APIs and ergonomic library design.


### Rule 3: Multiple Parameters Are Inferred Together


```
function pair&#x3C;A, B>(a: A, b: B): [A, B] { return [a, b]; }

const p = pair('x', 5);  // A = string, B = number; [string, number]
```


Each parameter is inferred independently from its argument.


### Rule 4: Contextual Typing


When TypeScript knows what the result should be (from context), it can flow type information *back* into the generic call:


```
function noOp&#x3C;T>(x: T): T { return x; }

const target: { id: string; name: string } = noOp({ id: 'x', name: 'y' });
// T inferred as { id: string; name: string }
```


The context (`target`'s declared type) drives the inference.


### Rule 5: Constraints Participate in Inference


When a type parameter has a constraint, the inferred type still has to satisfy the constraint, but the *inferred* type can be more specific than the constraint itself.


```
function longest&#x3C;T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

const s = longest('hello', 'world');      // T = string, return: string
const arr = longest([1, 2], [1, 2, 3]);   // T = number[], return: number[]
const mixed = longest('hello', [1, 2]);
//                            ^^^^^^^^
//   T must unify both args. TypeScript picks the join: string | number[].
//   But that join is not assignable to { length: number } in a useful way,
//   so the return type widens unhelpfully. Use overloads or split functions.
```


The takeaway: constraints filter what callers can pass, but inference still tries to find *the most specific T* that all argument positions agree on. When the arguments disagree, you either get a usable join (rare) or a wide return type that signals "your function probably wants two separate signatures here."


### Inference Limits


TypeScript's inference is local: it does not do whole-program type reasoning. If you need it to infer a type from many call sites, it cannot. You may have to provide the type explicitly. This is occasionally a frustration; the workaround is annotation.


A second limit worth knowing: inference does not flow backwards through arbitrary computations. If the relationship between two type parameters is "the result of applying some helper type to one of them," TypeScript can usually figure it out only in one direction. The other direction needs an explicit annotation or a conditional type with `infer` (next section). Marcus's rule is: if you find yourself writing a helper type that the compiler "should" be able to invert, stop. Annotate the value, ship the code, come back to it later if you actually need the inversion.


## 7.4.5 A First Look at `infer`


We cover conditional types properly in Chapter 8. Here we sneak in the smallest preview, because `infer` is the bridge between "TypeScript figured out my type" and "TypeScript figured out *part* of my type and named it for me."


The setup is a conditional type — a type-level `if`:


```
type IsString&#x3C;T> = T extends string ? 'yes' : 'no';
type A = IsString&#x3C;'hello'>;   // 'yes'
type B = IsString&#x3C;42>;        // 'no'
```


`T extends string ?` reads as "if T is a subtype of string." The two branches return different types. Now the trick: in the `extends` clause, you can introduce a new type variable with `infer`, and that variable captures whatever piece of the input type matched that position.


```
type ElementOf&#x3C;T> = T extends Array&#x3C;infer E> ? E : never;

type N = ElementOf&#x3C;number[]>;            // number
type S = ElementOf&#x3C;string[]>;            // string
type U = ElementOf&#x3C;Array&#x3C;{ id: string }>>; // { id: string }
type X = ElementOf&#x3C;'not an array'>;      // never
```


Read the conditional as: "if T matches the shape `Array&#x3C;E>` for some `E`, return that `E`; otherwise return `never`." The `infer E` *names* the piece you want to extract. The compiler does the matching.


Two more examples to fix the pattern, because Chapter 8 will use these constantly:


```
// Extract the return type of a function
type ReturnTypeOf&#x3C;F> = F extends (...args: never[]) => infer R ? R : never;

type R1 = ReturnTypeOf&#x3C;() => string>;                 // string
type R2 = ReturnTypeOf&#x3C;(x: number) => Promise&#x3C;User>>; // Promise&#x3C;User>

// Extract the resolved type of a Promise
type Awaited1&#x3C;T> = T extends Promise&#x3C;infer U> ? U : T;

type A1 = Awaited1&#x3C;Promise&#x3C;number>>;   // number
type A2 = Awaited1&#x3C;string>;            // string
```


`infer` is the type-system equivalent of regex capture groups. The pattern matches a shape; the named variable captures the piece of the input that filled that slot. Chapter 8 chains these into the more advanced utility types. For now, just notice: `infer` exists, and it is how the standard library implements `ReturnType&#x3C;F>`, `Parameters&#x3C;F>`, `Awaited&#x3C;T>`, and many others. You do not have to write your own; you do have to read theirs.


## 7.5 Where Generics Help (and Where They Hurt)


Generics are valuable when:


- The function preserves or transforms types in a regular way (`map`, `filter`, `reduce`, `pair`).
- A type relationship spans multiple positions (input and output, key and value).
- Library APIs need to be parametric over user types.


Generics hurt when:


- You add a type parameter that has only one realistic value. `function getById&#x3C;T extends User>(id: string): T` looks generic but usually `T` is just `User`; the parameter adds noise.
- The inference is too clever for readers. Heavy use of generics in chains can produce signatures readers cannot understand.
- You are using generics as a substitute for proper modeling. Sometimes "this can be one of three things" is better expressed as a discriminated union than as a generic.


### Common Misconception (reprise)


A common misconception is that generics make code "more reusable." They can, but the reuse must be real. If you only ever call `foo&#x3C;User>(...)`, the generic version of `foo` is more complex than `foo(user: User)` for no benefit. Add a type parameter only when at least two distinct types will use it.


Helena calls this "type-parameter inflation." She has reviewed many Crucible PRs that added type parameters to functions that only ever had one type used. Her stock comment: "You added `&#x3C;T>` but every call site uses string. Remove the parameter and use string."


### When a Generic Should Be Reverted to a Union


Marcus spent a Friday afternoon last summer debating whether to revert one of his own generics. The function in question had started life as:


```
function classify(input: string | number | boolean): 'string' | 'number' | 'boolean' {
  if (typeof input === 'string') return 'string';
  if (typeof input === 'number') return 'number';
  return 'boolean';
}
```


Six months later he rewrote it as a generic to "make it reusable":


```
function classify&#x3C;T extends string | number | boolean>(input: T):
  T extends string ? 'string' : T extends number ? 'number' : 'boolean' {
  if (typeof input === 'string') return 'string' as any;
  if (typeof input === 'number') return 'number' as any;
  return 'boolean' as any;
}
```


The generic version *does* produce a more precise return type — calling `classify('hello')` returns the literal type `'string'` instead of the union. But look at what it costs. The signature is now a three-line conditional type. The implementation has three `as any` casts because the conditional return type does not narrow inside the function body (a known TypeScript limitation: the return-type expression and the runtime branches don't agree on which branch we're in). Every change to the function risks breaking the cast soundness, and no compiler error will tell you.


Marcus reverted it. The original union-typed version was correct, readable, and had no escape hatches. The "more precise" version was harder to read, harder to maintain, and required `as any` to compile. The leverage of the generic was minimal — no real caller needed the literal `'string'` return; everyone treated it as the broader union anyway.


His takeaway, written in the Verdant style guide that afternoon: *a generic earns its place only if at least one caller benefits from the type relationship it preserves. If every caller throws the information away, the generic is decoration.* Watch what your callers actually do with the return type. If they immediately widen it, the generic was never doing work.


### Historical Sidebar: Contextual Inference vs Hindley–Milner


Academic discussions of type inference cite Hindley–Milner, the algorithm behind OCaml and Haskell. HM is *global*: it solves the whole program's constraint system at once and produces a *most general type*. In Haskell, `id = \x -> x` gets `forall a. a -> a` automatically, with no annotation anywhere.


TypeScript chose differently. Anders Hejlsberg's team rejected HM-style global inference for two reasons. First, JavaScript's structural typing and overloaded operators (`+` on numbers, strings, and almost anything via coercion) make HM produce types nobody wants — `(a, b) => a + b` becomes wildly overloaded and unreadable. Second, HM does not interact gracefully with subtyping; bolting subtyping onto HM is an open research area, and TypeScript needed to ship features (mapped types, conditional types, template literals) that HM was not designed to host.


Instead, TypeScript uses *contextual inference*: each expression's type is inferred from its local syntactic context, with information flowing both directions but not across function boundaries the way HM does. `const xs = [1, 2, 3]` is `number[]` from the literal; `xs.map(x => x.toString())` makes `x` `number` from `xs`'s element type. The flow is local — TypeScript does not refine `map`'s parameter type by walking every other call site in your program.


The cost is the verbose-generics complaint: sometimes contextual inference cannot reach far enough (typically when a callback parameter only resolves later in a chain) and TypeScript asks you to annotate `&#x3C;T>` by hand. The benefit is that errors are local, inference cost is bounded, and the type system can grow features the academic crowd considers unsound (`as`, `any`, declaration merging) without rewriting the engine. Incremental compilation stays feasible. The 2026 verdict: the trade was right. The verbosity is real but bounded; the alternative was a language that would not have shipped on this timeline.


## 7.6 Matt Pocock's Inference-First Style


Matt Pocock, whose Total TypeScript course is the dominant 2024-2026 teaching resource, advocates an "inference-first" style. The idea: write your types so TypeScript infers them naturally, rather than annotating everywhere.


The opposite (anti-pattern):


```
// Over-annotated
const users: User[] = await fetchUsers();
const count: number = users.length;
const names: string[] = users.map((u: User): string => u.name);
```


Every annotation here is redundant. TypeScript infers them all from `fetchUsers`'s return type.


The Pocock style:


```
const users = await fetchUsers();
const count = users.length;
const names = users.map(u => u.name);
```


Now each annotation is implied by inference. If `fetchUsers`'s return type changes, the rest follows automatically. If you needed `users: User[]` explicitly, it would be a hint to readers; if you do not, leave it implicit.


The annotation discipline: annotate function signatures (the contract) and key intermediate values where the type is non-obvious or where annotation aids the reader. Skip the rest. Let inference work.


### The Const Modifier


The `as const` and `const T` features we mentioned earlier are part of Pocock's inference-first toolkit. They let you write data declarations once and have the types follow naturally.


```
const ROUTES = [
  { path: '/users', handler: getUsers },
  { path: '/posts', handler: getPosts },
] as const;

// Routes inferred as readonly tuple of literal-typed objects:
// readonly [
//   { readonly path: '/users'; readonly handler: typeof getUsers },
//   { readonly path: '/posts'; readonly handler: typeof getPosts },
// ]

type RoutePath = typeof ROUTES[number]['path'];  // '/users' | '/posts'
```


The `RoutePath` type is derived from the data. Adding a new route adds a new path literal to the type automatically. No duplication.


## 7.7 Generic Types in Real APIs


Some recurring patterns in production TypeScript:


### Result Types


```
type Result&#x3C;T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function divide(a: number, b: number): Result&#x3C;number> {
  if (b === 0) return { ok: false, error: 'division by zero' };
  return { ok: true, value: a / b };
}
```


The discriminated union from Chapter 6, with the success type as a generic parameter. Many libraries provide their own `Result` type.


### Async Cache


```
class AsyncCache&#x3C;K, V> {
  private map = new Map&#x3C;K, Promise&#x3C;V>>();

  get(key: K, fetcher: () => Promise&#x3C;V>): Promise&#x3C;V> {
    if (!this.map.has(key)) {
      this.map.set(key, fetcher());
    }
    return this.map.get(key)!;
  }
}

const userCache = new AsyncCache&#x3C;string, User>();
const u = await userCache.get('user_1', () => fetchUser('user_1'));
```


Two type parameters: key and value. The cache works for any key/value pair.


### Builder Pattern


```
class QueryBuilder&#x3C;T extends Record&#x3C;string, unknown>> {
  private filters: Array&#x3C;(item: T) => boolean> = [];

  where&#x3C;K extends keyof T>(key: K, value: T[K]): this {
    this.filters.push(item => item[key] === value);
    return this;
  }

  run(items: T[]): T[] {
    return items.filter(item => this.filters.every(f => f(item)));
  }
}

const q = new QueryBuilder&#x3C;User>().where('name', 'Alice').where('age', 30);
const matches = q.run(allUsers);
```


This uses a generic with `keyof T` (introduced in Chapter 8). The `where` call autocompletes valid field names; the value's type is checked against the field's type.


## 7.8 Marcus's Verdant API Generic, Built in Four Steps


Marcus's team at Verdant maintains a small internal HTTP client with type-safe routes. The thing it does is unspectacular: send an HTTP request, get a typed response back. The interesting part is how the type signature evolved. It went through four versions before Marcus was satisfied. Each version illustrates one lesson about generics.


### Step 1: The `any` Version (Don't Ship This)


The first cut, written when the team was still mostly JavaScript:


```
async function api(route: string, options: any = {}): Promise&#x3C;any> {
  const res = await fetch(`https://api.verdant.app${route}`, options);
  return res.json();
}

const users = await api('GET /users');
users.forEach(u => console.log(u.nmae));   // typo, never caught
```


Everything compiles. Nothing is checked. `users` is `any`, so `.forEach` is `any`, so `u.nmae` is `any`, so the typo ships to production. The reason it ships is exactly the reason Marcus reached for `any` in the first place: he did not want to type every route by hand. The cost of the convenience is the protection. This is Thread C lie #2 (TypeScript hallucinations) in compact form — except the hallucination is the developer's own, not the LLM's: by accepting `any`, he is "claiming" a type the runtime never validates.


### Step 2: A String-Indexed Route Map (Better, But Still Loose)


Marcus introduced a route map and made the function read it:


```
type Routes = {
  'GET /users': User[];
  'GET /users/:id': User;
  'POST /users': User;
  'DELETE /users/:id': void;
};

async function api(route: keyof Routes, options: object = {}): Promise&#x3C;unknown> {
  const res = await fetch(`https://api.verdant.app${route}`, options);
  return res.json();
}

const users = await api('GET /users');   // users: unknown
```


Better — the route string is now constrained to a known set, so a typo at the call site fails to compile. But the return type is `unknown`, because the function signature has no way to look up *which* route was passed and return the matching response type. Every caller has to narrow the response themselves. The route map is half-used.


### Step 3: The Generic Lookup


The trick is to make the route a generic parameter so its specific literal value is preserved through the function. Then the return type can index into `Routes` with that literal:


```
async function api&#x3C;K extends keyof Routes>(
  route: K,
  options: object = {}
): Promise&#x3C;Routes[K]> {
  const res = await fetch(`https://api.verdant.app${route}`, options);
  return res.json();
}

const users = await api('GET /users');         // users: User[]
const user = await api('GET /users/:id');      // user: User
const out = await api('DELETE /users/:id');    // out: void
```


This is the key move. `K extends keyof Routes` binds `K` to the *specific* string literal the caller passed (`'GET /users'`, say), not the general `keyof Routes` union. `Routes[K]` indexes the map with that literal, recovering the exact response type. One signature, every route typed.


But `options: object` is still unsafe. The caller can pass `{}` to `'GET /users/:id'` even though the route obviously needs an `id`. We need the parameter shape to depend on the route too.


### Step 4: Per-Route Parameter and Body Types


Marcus split each route's metadata into `params`, `body`, and `response`:


```
type Routes = {
  'GET /users': { response: User[] };
  'GET /users/:id': { params: { id: string }; response: User };
  'POST /users': { body: Omit&#x3C;User, 'id'>; response: User };
  'DELETE /users/:id': { params: { id: string }; response: void };
};
```


Now the `options` parameter needs to be the intersection of "what params does this route have" and "what body does this route have." Using `infer` (which we previewed in §7.4.5):


```
type ParamsOf&#x3C;R> = R extends { params: infer P } ? { params: P } : {};
type BodyOf&#x3C;R>   = R extends { body: infer B }   ? { body: B }   : {};
type RespOf&#x3C;R>   = R extends { response: infer R0 } ? R0 : never;

async function api&#x3C;K extends keyof Routes>(
  route: K,
  options: ParamsOf&#x3C;Routes[K]> &#x26; BodyOf&#x3C;Routes[K]>
): Promise&#x3C;RespOf&#x3C;Routes[K]>> {
  const url = buildUrl(route, (options as any).params);
  const init = (options as any).body !== undefined
    ? { method: route.split(' ')[0], body: JSON.stringify((options as any).body) }
    : { method: route.split(' ')[0] };
  const res = await fetch(`https://api.verdant.app${url}`, init);
  return res.json();
}

const users = await api('GET /users', {});                          // OK; no params required
const user = await api('GET /users/:id', { params: { id: 'u_1' } });// OK
const created = await api('POST /users', { body: { name: 'A' } });  // OK
await api('GET /users/:id', {});
//                          ^^ Error: Property 'params' is missing
await api('POST /users', { body: { name: 'A', id: 'u_1' } });
//                                          ^^^^^^^^^^^^^ Error: 'id' is Omit'd
```


The three helper types pull out the metadata fields. The function signature combines them into the right argument shape per route. Calls with missing or wrong-typed fields fail to compile.


Notice the price. Inside the function body, there are two `as any` casts on `options`, because TypeScript cannot follow the conditional type through to know that `options.params` is defined exactly when `Routes[K]` has a `params` field. The compiler is willing to *check* the call site against the conditional type, but it is not willing to *narrow* inside the function body. This is a known limitation of conditional types; we will see it again in Chapter 8.


The casts are confined to one place — the implementation — and the calling-side type safety is full. Marcus considers this the right trade: ten lines of conditional-type machinery in the helper, one place where casts are needed, and every call site in the codebase is type-safe. Without this generic, the team would be writing one wrapper function per route (Verdant has 140+) or living with `unknown` everywhere. Marcus shipped this in 2023; the team has saved hundreds of hours of API-typing work since.


This is what generics are *for*. The four-step evolution is the lesson. Each step earns its complexity by removing a class of bug that the previous step still allowed. Stop at the step that covers your actual call sites; do not climb further than you need.


### Failure-Case Mini-Post-Mortem: The Day the Inference Quietly Widened


An internal team Marcus consulted with — a logistics company building a typed event bus — shipped a regression in early 2026 that took two weeks to track down. Their generic event-dispatch function looked like this:


```
function dispatch&#x3C;E extends EventBase>(event: E): Promise&#x3C;void> { /* ... */ }
```


`EventBase` was `{ type: string; payload: unknown }`. Every concrete event was a discriminated union variant: `{ type: 'order.placed'; payload: OrderPlaced }`, and so on. Callers usually wrote `dispatch({ type: 'order.placed', payload: order })` and the compiler inferred `E` as the full variant type. Strong types, good telemetry, everyone happy.


The regression slipped in when an engineer added a wrapper:


```
function dispatchAll(events: EventBase[]): Promise&#x3C;void[]> {
  return Promise.all(events.map(e => dispatch(e)));
}
```


Looks innocent. The bug: when `dispatch` is called inside `events.map(e => dispatch(e))`, `e` is typed as `EventBase` (the array's element type), so `E` is inferred as `EventBase`. The specific variant information is gone. Telemetry that downstream code relied on — "dispatch was called with an `order.placed` event" — silently degraded to "dispatch was called with some event base." The audit log lost its specificity for two weeks before a quarterly review caught it.


The fix was three lines: change the wrapper to take a generic. `function dispatchAll&#x3C;E extends EventBase>(events: E[]): Promise&#x3C;void[]>` preserves the variant type through the array. The deeper lesson is the one Marcus underlined in his postmortem note: *generic inference is local*. When you put a generic call inside a non-generic wrapper, the wrapper's typed boundary collapses the generic to the boundary type. If you want the precision to survive, every wrapping function on the path needs its own generic. Verdant's review checklist now flags any function that calls a generic API inside a non-generic wrapper.


### AI Collaboration Sidebar: Artifact-Dissection


An AI assistant generated this generic utility for a Verdant teammate who asked for "a flexible fetch wrapper":


```
async function fetchData&#x3C;
  TData,
  TError extends Error = Error,
  TOptions extends RequestInit = RequestInit
>(
  url: string,
  options?: TOptions,
  transformer?: &#x3C;TRaw>(raw: TRaw) => TData
): Promise&#x3C;{ data: TData | null; error: TError | null }> {
  try {
    const res = await fetch(url, options);
    const json = await res.json();
    return { data: transformer ? transformer(json) : json, error: null };
  } catch (e) {
    return { data: null, error: e as TError };
  }
}
```


**Your task:** identify which type parameters are doing real work and which are unnecessary.


- `TData`: earns its keep. It flows through to the return type and forces callers to declare what shape they expect.
- `TError extends Error`: does not earn its keep. The `catch` block casts with `as TError` anyway, so no actual checking occurs. `Error | null` in the return type is more honest.
- `TOptions extends RequestInit`: does not earn its keep. `fetch` already accepts `RequestInit`; a subtype constraint solves a problem nobody has.
- `TRaw` on the transformer: an inline generic on a callback adds visual noise — callers cannot control it and `json` is already `any`.


The useful version has one type parameter: `TData`. The rest is type-system theater. When an AI generates multi-parameter generic wrappers, ask: which parameter would I miss if it were gone?


## 7.X Exercises


### Concept Check


**Q1.** Why does this generic function not type-check?


```
function getProperty&#x3C;T>(obj: T, key: string): T[typeof key] {
  return obj[key];
}
```


**Answer:** `string` is too broad for `key`'s type. You cannot index `T` by arbitrary string. The fix uses `keyof T`:


```
function getProperty&#x3C;T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
```


Now `K` is constrained to keys of `T`, and the return type `T[K]` correctly looks up the property type.


**Q2.** Write a generic `swap` function that takes a tuple `[A, B]` and returns `[B, A]`.


**Answer:**


```
function swap&#x3C;A, B>(t: [A, B]): [B, A] {
  return [t[1], t[0]];
}
const r = swap(['x', 5]); // [number, string]
```


**Q3.** What is the difference between `function f&#x3C;T>(x: T): T` and `function f(x: unknown): unknown`?


**Answer:** The generic version preserves type information: `f(5)` returns `number`. The unknown version returns `unknown` regardless of input, forcing callers to narrow.


**Q4.** Explain `as const`.


**Answer:** `as const` is an assertion that preserves literal types in the inferred type. Without it, `const x = 'a'` infers `string`; with `as const`, it infers `'a'`. Useful for preserving narrow types in nested data structures.


**Q5.** When should you NOT use generics?


**Answer:** When only one type ever uses the parameter; when the parameter has no constraint and serves no inference role; when the readability cost exceeds the type-safety benefit. Type-parameter inflation is a real cost.


### Application Problems


**Q1.** Write a generic `pluck` function: `pluck&#x3C;T, K extends keyof T>(arr: T[], key: K): T[K][]`. Test it on an array of users.


**Answer:**


```
function pluck&#x3C;T, K extends keyof T>(arr: T[], key: K): T[K][] {
  return arr.map(item => item[key]);
}

interface User { id: string; name: string; age: number }
const users: User[] = [
  { id: 'u1', name: 'Alice', age: 30 },
  { id: 'u2', name: 'Bob', age: 25 },
];

const names = pluck(users, 'name');   // string[]
const ages = pluck(users, 'age');     // number[]
```


**AI-collaboration sub-question:** If the LLM writes `function pluck&#x3C;T>(arr: T[], key: string)`, what does the caller lose?


**Answer:** The caller loses the key→value type relationship. Without `K extends keyof T`, the compiler does not know that `key` is a property name *of T*, so `arr.map(item => item[key])` falls through to an `any` (or, with `noImplicitAny`, fails to compile entirely and the LLM patches it with a cast). Three concrete losses follow. First, the call site `pluck(users, 'naem')` — typo — compiles without complaint, because `key: string` accepts any string. Second, the return type drops to `any[]` (or `unknown[]`), so downstream code has to narrow again. Third, refactoring `User` to rename `name` to `displayName` no longer surfaces the obsolete `pluck(users, 'name')` calls because there is no type relationship to break. The `K extends keyof T` version turns the property name into a checked symbol: typos fail, refactors propagate, return types stay precise. The "purpose" of the generic is exactly this relationship; the parameterless version is the generic stripped of the only thing it was doing.


**Q2.** Write a generic `groupBy` function that groups an array by a key extractor, returning `Map&#x3C;K, T[]>`.


**Answer:**


```
function groupBy&#x3C;T, K>(arr: T[], keyFn: (item: T) => K): Map&#x3C;K, T[]> {
  const result = new Map&#x3C;K, T[]>();
  for (const item of arr) {
    const k = keyFn(item);
    const group = result.get(k);
    if (group) group.push(item);
    else result.set(k, [item]);
  }
  return result;
}

const byAge = groupBy(users, u => u.age);  // Map&#x3C;number, User[]>
```


**AI-collaboration sub-question:** If the LLM returns `Record&#x3C;string, T[]>`, what does it lose?


**Answer:** It loses the key type and gains a silent coercion. `Record&#x3C;string, T[]>` says "the keys are strings" — which means a key extractor that returns `number`, `Date`, or a discriminated-union literal type gets *coerced* to its string representation at insertion. `result[date.toString()]` is the implicit operation; `'Mon Dec 23 2024 ...'` becomes the key. If two distinct keys happen to stringify to the same value (`undefined` and the string `'undefined'`; two `Date`s in different timezones formatted identically), the grouping collapses them silently. `Map&#x3C;K, T[]>` keeps the key as a real value of type `K`, with identity-based lookup. The cost is that `Map` is slightly less ergonomic than an object (no spread syntax, no `JSON.stringify` for free). The benefit is that the grouping is correct. Marcus's rule at Verdant: any grouping function whose key is not statically `string` should return `Map`. `Record` is for the case where the keys are *known* to be a finite set of string literals.


**Q3.** Define a `Result&#x3C;T, E>` type and write `unwrapOr`, a function that returns the value or a default.


**Answer:**


```
type Result&#x3C;T, E> = { ok: true; value: T } | { ok: false; error: E };

function unwrapOr&#x3C;T, E>(r: Result&#x3C;T, E>, fallback: T): T {
  return r.ok ? r.value : fallback;
}

const r1: Result&#x3C;number, string> = { ok: true, value: 42 };
const r2: Result&#x3C;number, string> = { ok: false, error: 'oops' };
unwrapOr(r1, 0); // 42
unwrapOr(r2, 0); // 0
```


**Q4.** Use `Partial&#x3C;T>` to write an `update&#x3C;T>(obj: T, patch: Partial&#x3C;T>): T` function that merges a patch into an object.


**Answer:**


```
function update&#x3C;T extends object>(obj: T, patch: Partial&#x3C;T>): T {
  return { ...obj, ...patch };
}

const u = update({ name: 'A', age: 30 }, { age: 31 });  // { name: 'A', age: 31 }
```


### Think Deeper


**Q1.** Generics vs. function overloads: when to use each?


**Position:** Reach for generics first; reach for overloads only when generics genuinely cannot express the relationship. A generic captures *a rule*: "for any T, given a T, return a T." That rule is one signature, scales to every caller-supplied type, and survives refactors. Overloads capture *a finite list of cases*: "if you pass A, you get X; if you pass B, you get Y." Every new case is a new line in the signature, and the compiler chooses among them by sequential matching from top to bottom, with the *implementation* signature kept private. Generics scale; overloads enumerate.


The opposing position: overloads beat generics when the type relationship is genuinely non-parametric. The classic example is `document.createElement`: the return type depends on the *literal string* passed (`'div'` → `HTMLDivElement`, `'a'` → `HTMLAnchorElement`), and the mapping is not captured by any algebraic relationship — it is a lookup table. You *could* express it with `K extends keyof HTMLElementTagNameMap` and `HTMLElementTagNameMap[K]`, and the standard library does, but for libraries that ship one or two such tables, overloads are clearer to readers than a wall of conditional types. The other place overloads still win is when the function's *runtime* behavior differs by argument shape (different branches, different side effects) and you want each shape documented separately for the human reader.


Net: generics for relationships, overloads for enumerations or for documenting distinct shapes. In 2026 TypeScript, the generic version is usually shorter; reach for it first.


**Q2.** Heavy generics make signatures hard to read. How do you balance type safety with readability?


**Position:** Push the complexity behind named helper types and keep the public signature short. The Verdant API generic in §7.8 is the model: `ParamsOf&#x3C;R>`, `BodyOf&#x3C;R>`, `RespOf&#x3C;R>` are three small named types, and the main `api` signature uses them by name. A reader sees `(route: K, options: ParamsOf&#x3C;Routes[K]> &#x26; BodyOf&#x3C;Routes[K]>)` and gets the *shape* of what is happening without having to mentally evaluate the conditional types. If they need the details, the helper types are one definition away. Compare to inlining everything into the `api` signature — readable for a Matt Pocock fan, opaque for everyone else.


The opposing position is that even with helper types, generic-heavy signatures impose a cognitive tax on every reader, every time, forever. Some teams (particularly in less type-mature codebases) explicitly cap signatures at one generic parameter and accept the resulting duplication. They argue, with some justification, that a function copy-pasted four times for four call sites is easier to maintain than one generic function with three conditional-type helpers.


The honest answer is taste-dependent and team-dependent. Lean toward extracting helper types and keeping the public signature compact when (a) the team is comfortable reading conditional types, (b) the function has more than three call sites with distinct types, and (c) refactor pressure on the type relationship is real. Lean toward duplication when any of those is false. Marcus and Helena lean toward generics with helpers; Kyle Simpson, in his "you might not need TypeScript" mode, would lean toward duplication. Both views can be defended.


**Q3.** Hejlsberg said TypeScript prioritizes pragmatic over sound. How does this show up in generic inference?


**Position:** TypeScript's inference is *intentionally* incomplete in three places, and each incompleteness is the right call. First, inference is local — a generic call site does not look at how its result is used elsewhere in the program. Whole-program inference (HM-style, see §7.6) would catch more cases but at unbounded compile-time cost and with error messages that point to "somewhere in your program." Local inference produces fast compiles and errors that point at the offending file. Second, literal-type widening defaults to the broader type (`number` not `5`) unless the caller opts in. Without widening, function signatures would litter with literal types that nobody asked for; with the `const` modifier and `as const` opt-ins, callers who *do* want the literal can have it. Third, variance is checked structurally and not enforced beyond what soundness needs in practice — TypeScript treats `Array&#x3C;T>` as covariant in `T` even though arrays are mutable (technically unsound), because the alternative would reject so much real-world code that adoption would suffer.


The opposing position, advanced mostly by people who have studied Haskell, is that the unsoundness has costs. Type errors that slip past TypeScript do ship to production. Variance bugs around arrays and function parameters are real. A more rigorous type system would catch them. TypeScript's defense — "we catch 90% of the bugs at 10% of the cognitive cost, and you can opt into stricter modes with `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, etc." — is empirically right but academically incomplete.


The 2026 verdict: most working programmers prefer the trade. The 10% of bugs that slip through are usually caught by tests and runtime validators (Zod, Valibot). The 90% the compiler catches early would not be caught by any number of tests. If TypeScript had prioritized soundness, it would never have shipped at scale on JavaScript; the pragmatic call was the only one that produced a usable language.


## Chapter Summary


Generics parameterize types by other types. They preserve type information across operations and let you write functions and types that work with many concrete types. The basic syntax: `function f&#x3C;T>(x: T): T`. Constraints (`T extends X`) restrict the parameter. Default parameters (`&#x3C;T = unknown>`) make callers optional.


Inference is mostly intuitive: TypeScript walks the call site, matches arguments to parameters, and fills in type variables. Widening (literal to broader) is the default; `as const` and `const T` opt into narrow inference. Multiple parameters infer together; contextual typing flows information backward.


The utility types (`Record`, `Partial`, `Pick`, `Omit`) are generic types you will use constantly. They are implemented with conditional and mapped types, which we will cover in Chapter 8. Matt Pocock's inference-first style: annotate function signatures, let inference handle the rest.


Generics hurt when overused (type-parameter inflation), when they substitute for proper modeling (discriminated unions are often clearer), or when the readability cost exceeds the type-safety benefit. Helena's review discipline catches this regularly.


Real-world generics power most of the libraries we will use: `Array.map`, `Promise&#x3C;T>`, Drizzle queries, Hono RPC, the Verdant internal API client. Generics are not exotic; they are the workhorse of typed JavaScript.


Chapter 8 takes us into type programming proper: conditional types, mapped types, template literal types. We will see how `Partial&#x3C;T>` and `Pick&#x3C;T>` are implemented. We will also see where to stop: most production code does not need these features, and reaching for them in application code is a common over-engineering signal.

© Socratopia — socratopia.app← PreviousTS Fundamentals + Narrowing + Discriminated Unions + ExhaustivenessNext →Type Programming and Where to Stop•*Marcus's four-step evolution of the Verdant API client lands on something surprisingly small: just enough generics, no more. Want to grab a wrapper function from your own code and walk through the same four steps to see where yours would stop?

Download FreeSocratopia · No reading required · No language barrier