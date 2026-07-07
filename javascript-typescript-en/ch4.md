# Chapter 4: Scope, Hoisting, `this`, and Closures


Helena Kowalski once gave a conference talk titled "Closures Are How JavaScript Does Everything." She meant it almost literally. Event handlers are closures. Module patterns are closures. Iterator generators are closures. React hooks are closures. Promise callbacks are closures. The entire async I/O model of JavaScript depends on functions capturing variables from their enclosing scope and surviving long after their enclosing function returns.


This is the chapter where we make that claim concrete. Closures are not a separate language feature; they are the inevitable consequence of three other features (lexical scope, first-class functions, garbage collection) sitting on top of each other. Once you see how the three combine, the entire async surface of JavaScript stops feeling like magic. You can predict what variables a callback will see; you can predict when memory will be freed; you can predict what `this` will refer to inside a method passed as a value.


We will also tackle the four behaviors that confuse programmers most often: variable hoisting (why `console.log(x); var x = 5` does not crash), function hoisting (why function declarations are available before they are defined), the four `this`-binding rules (and why arrow functions are different), and the late-binding-in-loops gotcha (a closure-over-mutable-state footgun that LLMs frequently reproduce — adjacent to Thread C lie #3, async/Promise confusion, when it appears in `setTimeout`/`forEach` callbacks).


This is the last foundational chapter. Once you finish it, Part II's TypeScript material can land directly on top of a complete JavaScript model.


## 4.1 Lexical Scope: What a Variable Means Depends on Where It Was Written


JavaScript uses **lexical scope**, sometimes called "static scope": the meaning of a variable name is determined by where in the source code the variable appears, not by the runtime call chain.


Consider:


```
let x = 'outer';

function inner() {
  console.log(x);
}

function caller() {
  let x = 'inner';
  inner();
}

caller(); // logs 'outer', not 'inner'
```


`inner` references `x`. To resolve `x`, JavaScript looks at the place where `inner` was *written* (its lexical environment), not where it was *called*. `inner` was written in a scope where `x` was `'outer'`, so that is what it sees. The fact that `caller` defined a local `x` before calling `inner` does not matter.


A language with **dynamic scope** would behave the opposite way: `inner` would look at the call chain, find `caller`'s `x`, and log `'inner'`. Bash, early Lisp dialects, and some other languages used dynamic scope. JavaScript does not.


Lexical scope makes code locally readable: you can understand what a function sees by reading its source and the source surrounding it. You do not need to know who calls it. This is the foundation of every JavaScript style of programming, from simple scripts to React component trees.


### Scope Hierarchies and the Chain


Scopes nest. Every function creates a new scope. Variables declared in an outer scope are visible to inner scopes:


```
const global = 'g';

function outer() {
  const o = 'o';

  function middle() {
    const m = 'm';

    function inner() {
      console.log(global, o, m); // 'g o m'
    }

    inner();
  }

  middle();
}

outer();
```


When `inner` looks up `o`, JavaScript first checks `inner`'s own scope (no `o`), then `middle`'s scope (no `o`), then `outer`'s scope (found, `'o'`). This is the **scope chain**: a function carries a reference to its enclosing scope, which carries a reference to *its* enclosing scope, and so on up to the global scope.


In Chapter 2 we drew the prototype chain. The scope chain is a parallel mechanism but for variables instead of properties. They serve different purposes and have different rules; the structural similarity is a coincidence (though both reflect "look up by walking a chain" as a general strategy).


### Block Scope: `let` and `const` vs `var`


JavaScript originally had only function-level scope: a variable declared with `var` was visible everywhere in the enclosing function, regardless of which block (`{ ... }`) introduced it.


```
function example() {
  if (true) {
    var x = 1;
  }
  console.log(x); // 1 (x is function-scoped, visible outside the block)
}
```


This was a mistake. It encouraged bugs where loop counters leaked, where conditional declarations were not actually conditional, where the same name in different blocks of one function meant the same variable.


ES6 fixed this by adding `let` and `const`, which are **block-scoped**: visible only inside the enclosing `{ ... }` block.


```
function example() {
  if (true) {
    let y = 1;
    const z = 2;
  }
  console.log(y); // ReferenceError: y is not defined
}
```


In modern code, `var` is dead. Use `let` for variables you will reassign, `const` for variables you will not. Linters like ESLint and Biome flag `var` declarations as warnings. We will see in Section 4.3 that `var` also interacts with hoisting in surprising ways, which is the second reason to avoid it.


`const` does not mean "immutable value." It means "this binding cannot be reassigned." If you `const arr = [1, 2, 3]`, you cannot do `arr = [4, 5, 6]`, but you can do `arr.push(4)`. The array contents are mutable; only the variable reference is fixed. To get genuine immutability, use `Object.freeze(obj)` (shallow), deep-freeze via recursion (or use a library like Immer for immutable structures).


### Definition: Lexical scope


The **lexical scope** of a piece of code is the set of variables it can access, determined entirely by where the code is written. A function's lexical scope includes its parameters, its local variables, and the variables of every enclosing function (and the global scope) up to the top of the program.


In plain language: a function knows about the variables that surround its declaration, not the variables that surround its call site. This is the rule for almost every modern programming language. Read the source, and you can predict what every name in every function refers to.


This rule is what makes closures possible. When a function captures a variable from its enclosing scope, the capture is based on lexical position, not on call-time machinery.


## 4.2 First-Class Functions Recap


We covered this in Chapter 2, but it bears re-emphasis: in JavaScript, functions are values. They can be assigned, passed, returned, stored.


```
const f = function(x) { return x * 2; };
const g = f;
console.log(g(5)); // 10

const fns = [(x) => x + 1, (x) => x * 2, (x) => x - 3];
for (const fn of fns) console.log(fn(10)); // 11, 20, 7

function makeAdder(n) {
  return function(x) { return x + n; }; // returning a function
}
const addFive = makeAdder(5);
console.log(addFive(3)); // 8
```


That last example (`makeAdder`) is already using a closure: the returned function captures `n` from `makeAdder`'s scope. We will get to closures formally in Section 4.5.


The two function-literal syntaxes:


```
// Function expression
const f = function(x) { return x * 2; };

// Function declaration
function g(x) { return x * 2; }

// Arrow function
const h = (x) => x * 2;
const i = x => x * 2;        // single param can drop parens
const j = (x, y) => x + y;
const k = () => 'no args';
const l = (x) => {            // multi-statement body needs braces and return
  const y = x + 1;
  return y * 2;
};
const m = (x) => ({ x });    // returning an object literal needs parens
```


Function declarations are hoisted; function expressions and arrow functions are not (Section 4.3). Arrow functions have different `this` semantics than regular functions (Section 4.4).


## 4.3 Hoisting: What Comes Before the Declaration


JavaScript's parser does a pass over your code before executing it, finding all declarations and "hoisting" them to the top of their enclosing scope. This sounds harmless but has consequences.


### Function Declaration Hoisting


```
greet(); // works: 'Hello'

function greet() {
  console.log('Hello');
}
```


The function declaration `function greet()` is hoisted to the top of the enclosing scope. By the time `greet()` runs, the function is available. This is convenient for top-down-readable code: you can call `main()` at the top of a file and define it below.


Function expressions assigned to variables are *not* hoisted in this way:


```
greet(); // TypeError: greet is not a function

var greet = function() {
  console.log('Hello');
};
```


The `var greet` declaration is hoisted (to undefined), but the assignment runs in normal order. So at the call site, `greet` is undefined, and calling undefined throws.


### `var` Hoisting


```
console.log(x); // undefined (not ReferenceError)
var x = 5;
console.log(x); // 5
```


`var x` is hoisted to the top of the enclosing function scope (with initial value `undefined`). The assignment `x = 5` runs in place. So the first log sees `undefined`, not a ReferenceError.


This is the "var is broken" complaint. Variable declarations from anywhere in the function are accessible (as `undefined`) from the function's start. This makes it possible to use a variable before declaring it, which almost always means a bug.


### `let` and `const` Hoisting: The Temporal Dead Zone


`let` and `const` are *also* hoisted, but they are not initialized until their declaration runs. Between the start of the scope and the declaration, the variable exists but cannot be accessed.


```
console.log(y); // ReferenceError: Cannot access 'y' before initialization
let y = 5;
```


The error message is specific: it tells you the variable exists (so it knows the name) but it has not been initialized. This window between "scope entered" and "declaration executed" is called the **temporal dead zone (TDZ)**. The TDZ exists to catch the use-before-declare bugs that `var` quietly allowed.


In practice, TDZ rarely surprises modern JavaScript programmers, because we declare variables before using them. The TDZ is just the language enforcing what you already do.


### Function Hoisting in Blocks: Watch Out


A function declaration inside a block has subtle behavior. In strict mode (which ES modules and `class` bodies enforce):


```
function example() {
  'use strict';
  if (true) {
    function inner() { return 'a'; }
    console.log(inner()); // 'a' (inside block, function exists)
  }
  console.log(inner()); // ReferenceError (outside block, function does not exist)
}
```


In strict mode, block-level function declarations are block-scoped. In sloppy mode (pre-ES5 code), they leaked to the function scope, and the rules were implementation-dependent. Modern code is always in strict mode (TypeScript and ES modules force it), so block-level function declarations are predictable.


The cleanest style: declare functions at the top of a file or inside a function, not inside a block. If you need a function inside a block, assign a function expression to a `const`: `const inner = () => 'a';`. This avoids any hoisting subtlety.


### Practical Style


The 2026 style summary:


1. Use `const` by default. Use `let` for variables you will reassign. Do not use `var`.
2. Declare variables before using them. Linters enforce this; the TDZ catches it at runtime.
3. Use function declarations at the top level of files (where hoisting helps with top-down readability) and arrow functions inline (where hoisting does not matter).
4. Avoid nested function declarations inside blocks; use arrow function expressions assigned to consts.


With these habits, hoisting becomes invisible. You write code that does not depend on hoisting either way.


## 4.4 The `this` Keyword: Four Rules


The `this` keyword is the most-confusing single feature in JavaScript. It refers to different things depending on how the function is called. There are four call-site rules that determine `this`, applied in this priority order:


### Rule 1: `new` binding


When you call a function with `new`, `this` is bound to the freshly-created object (per the four-step `new` recipe from Chapter 2).


```
function Foo() {
  this.x = 1;
}
const f = new Foo();
console.log(f.x); // 1
```


### Rule 2: Explicit binding (`.call`, `.apply`, `.bind`)


`call` and `apply` invoke a function with an explicitly-specified `this`. `bind` returns a new function with `this` pre-bound.


```
function greet() {
  return `Hello, ${this.name}`;
}

const user = { name: 'Priya' };
console.log(greet.call(user));           // 'Hello, Priya'
console.log(greet.apply(user));          // 'Hello, Priya' (same; apply takes an array of args)

const bound = greet.bind(user);
console.log(bound());                     // 'Hello, Priya'
```


`call(thisArg, arg1, arg2, ...)` invokes immediately with separate arguments. `apply(thisArg, argsArray)` invokes immediately with an array of arguments. `bind(thisArg, ...args)` returns a new function whose `this` is `thisArg` and which, when called, prepends `args` to its own arguments.


### Rule 3: Implicit binding (method call)


When you call a function as a method of an object (`obj.method()`), `this` is bound to `obj`.


```
const user = {
  name: 'Priya',
  greet() {
    return `Hello, ${this.name}`;
  }
};
console.log(user.greet()); // 'Hello, Priya'
```


The binding is based on the *call site*, not the definition. If you extract the method and call it separately, the implicit binding is lost:


```
const greet = user.greet;
console.log(greet()); // 'Hello, undefined' in strict mode; or TypeError; this is the global object in sloppy mode
```


This is a famous source of bugs. Passing a method as a callback (`button.addEventListener('click', user.greet)`) loses the `this` binding. The fix is either `bind` (`user.greet.bind(user)`) or wrapping in an arrow function (`() => user.greet()`).


### Rule 4: Default binding (no other rule applies)


If a function is called with no special form, `this` is the global object (`window` in browsers, `globalThis` in modern code) in sloppy mode, or `undefined` in strict mode.


```
'use strict';
function f() { return this; }
console.log(f()); // undefined
```


```
// sloppy mode (no 'use strict')
function f() { return this; }
console.log(f()); // the global object (window, globalThis)
```


Modules and class bodies are always strict mode, so default binding usually gives you `undefined`. If you try to do something with `this.x` in a function called without a binding, you get a TypeError: `cannot read properties of undefined`.


### Arrow Functions: No Own `this`


Arrow functions do not have their own `this`. They inherit `this` from the enclosing lexical scope.


```
const user = {
  name: 'Priya',
  greet() {
    setTimeout(function() {
      console.log(this.name); // undefined (or window.name); function's this is not user's
    }, 100);
  }
};

const userArrow = {
  name: 'Priya',
  greet() {
    setTimeout(() => {
      console.log(this.name); // 'Priya' (arrow inherits this from greet)
    }, 100);
  }
};
```


This is the most common practical use of arrow functions: when you want a callback to share its enclosing `this`. Before arrow functions, the idiom was `var self = this; setTimeout(function() { self.name ... }, 100);`. Arrow functions made that idiom obsolete.


The mirror of this: if a callback is set up to receive its own `this` from the caller (event listeners, jQuery-style chains, mocha's `this.timeout(...)` in test fixtures), do *not* use arrow functions. Use regular `function` to let the caller's `this` binding happen.


```
// Wrong: arrow captures outer this, ignores caller-provided this
button.addEventListener('click', () => {
  this.classList.add('clicked'); // 'this' is the surrounding lexical context, not the button
});

// Right: regular function lets addEventListener bind this to the button
button.addEventListener('click', function() {
  this.classList.add('clicked'); // 'this' is the button
});

// Also right: capture explicitly
button.addEventListener('click', (event) => {
  event.target.classList.add('clicked');
});
```


The decision rule: arrow functions when you want `this` to be the enclosing scope's; regular functions when you want `this` to be call-site-determined.


### Class Methods and `this`


Inside a class method, `this` is the instance (per the implicit binding rule). But if you extract the method, you lose the binding:


```
class Counter {
  count = 0;
  increment() {
    this.count++;
  }
}

const c = new Counter();
c.increment();           // works, this is c
const inc = c.increment;
inc();                   // TypeError: cannot read properties of undefined (this is undefined)
```


Two common fixes:


```
class Counter {
  count = 0;
  // Option A: arrow function as class field (inherits 'this' from constructor scope)
  increment = () => {
    this.count++;
  };
}

class Counter2 {
  count = 0;
  increment() {
    this.count++;
  }
  constructor() {
    this.increment = this.increment.bind(this);
  }
}
```


Option A (arrow class field) is simpler and is the modern style for methods you intend to pass as callbacks. Option B (bind in constructor) was the pre-class-fields workaround. Both work; both have memory overhead (each instance gets its own function, instead of sharing the prototype's method).


For methods that are always called as `instance.method()` and never passed as callbacks, regular method syntax is best; the prototype-shared function saves memory and the binding works correctly.


## 4.5 Closures: Functions That Remember


Now we have all the pieces to define closures.


A **closure** is a function that captures variables from its enclosing lexical scope. When the function is called, it can read (and sometimes write) those captured variables, even if the enclosing function has already returned.


The mechanism: when a function is created, JavaScript attaches to it a reference to its enclosing scope (the **lexical environment**). When the function is called, the engine first looks up local variables, then walks the scope chain to the enclosing environment, then *that* environment's enclosing one, and so on. If the function still has a reference, the engine cannot garbage-collect the captured environment, so the variables remain alive.


```
function makeCounter() {
  let count = 0;
  return {
    increment() { count++; return count; },
    decrement() { count--; return count; },
    get() { return count; }
  };
}

const c = makeCounter();
console.log(c.get());        // 0
console.log(c.increment());  // 1
console.log(c.increment());  // 2
console.log(c.get());        // 2
```


`makeCounter` returns an object containing three functions. Each function captures `count` from `makeCounter`'s scope. After `makeCounter` returns, `count` is still alive, because the three functions still hold a reference to the scope. The three functions share the same `count`: this is the closure.


If you call `makeCounter()` a second time, you get a *different* `count`:


```
const c1 = makeCounter();
const c2 = makeCounter();
c1.increment();              // c1's count is now 1
console.log(c2.get());       // 0 (c2's count is independent)
```


Each call to `makeCounter` creates a new lexical environment with its own `count`. The closures captured by `c1` are different from those captured by `c2`.


### Closures Are Everywhere


Once you see the pattern, you start seeing closures everywhere in real code.


**Event handlers** capture variables from their setup scope:


```
function setupButton(buttonElement, label) {
  buttonElement.addEventListener('click', () => {
    console.log(`Button "${label}" clicked`);
  });
}
```


The arrow function captures `label`. When the user clicks the button (much later), the handler logs the captured label.


**Module patterns** use closures for private state. Before ES6 modules, this was the standard pattern:


```
const counterModule = (function() {
  let count = 0;
  return {
    increment() { count++; return count; },
    get() { return count; }
  };
})();
```


The IIFE (immediately-invoked function expression) creates a scope. The returned object has methods that capture `count`. From outside, you cannot access `count` directly; only through `increment` and `get`. This is encapsulation without classes.


**React hooks** are closures over the hook's setup:


```
function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const increment = () => setCount(count + 1);
  return { count, increment };
}
```


The returned `increment` function captures `count` and `setCount` from the hook's invocation scope. We will return to React hooks in Chapter 25.


**Async callbacks** capture variables that outlive the synchronous call:


```
async function fetchAndProcess(url) {
  const startTime = Date.now();
  const response = await fetch(url);
  const data = await response.json();
  console.log(`Took ${Date.now() - startTime}ms`); // closure over startTime
  return data;
}
```


The `console.log` line runs after the await, but `startTime` is still in scope because it was captured at function-entry time.


### The Late-Binding-in-Loops Gotcha


Here is the classic closure bug:


```
for (var i = 0; i &#x3C; 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// logs: 3, 3, 3
```


You might expect 0, 1, 2. The reason it logs 3, 3, 3: `var i` is function-scoped (one variable for the whole loop). All three arrow functions capture the *same* `i`. By the time the setTimeouts fire, the loop has incremented `i` to 3 and the captures all see that final value.


The fix: use `let i`, which is block-scoped (one variable per iteration):


```
for (let i = 0; i &#x3C; 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// logs: 0, 1, 2
```


`let` in a `for` loop creates a fresh binding per iteration. Each arrow function captures its own iteration's `i`.


This is one of the practical reasons `let` is preferred over `var`. It eliminates an entire category of closure bugs.


### Definition: Closure


A **closure** is the combination of a function and the lexical environment within which that function was declared. When the function is invoked, it can access variables from that environment, even if the enclosing function has finished executing.


In plain language: every JavaScript function has a hidden bag containing references to all the variables it can see. The bag is set up when the function is created, based on where in the source the function was written. The bag stays alive as long as the function does.


A function that does not use any variables from its enclosing scope is technically still a closure (it has a bag, but the bag is unused). The interesting closures are the ones that do use captures, and the ones that outlive their enclosing function call.


### Common Misconception


A common misconception: "closures are slow." They are not. Modern JavaScript engines optimize closures aggressively; reading a captured variable is essentially the same speed as reading a local variable. The overhead of closures is in memory (the captured environment is alive while the closure is alive), not in execution speed. If a closure captures a large object, that object cannot be garbage-collected while the closure exists. This is occasionally a memory-leak source: a long-lived callback that captures something it does not actually use, keeping the object alive unnecessarily.


The fix: only capture what you need. If a closure needs only one property of a big object, capture that property locally instead of the whole object:


```
function setupHandler(bigObj) {
  const idOnly = bigObj.id;
  return () => console.log(idOnly); // captures just idOnly, not bigObj
}
```


This is rarely worth worrying about for short-lived closures, but it matters for long-lived ones (event handlers on globals, modules, server request handlers).


## 4.6 Helena's First PR Review


The first time Helena reviewed a Crucible PR (years before the events of this book), she introduced what she came to call her "closure clarity check." The PR she was reviewing contained this code:


```
function makeValidators(rules) {
  const validators = [];
  for (var i = 0; i &#x3C; rules.length; i++) {
    validators.push(function(value) {
      return rules[i].test(value);
    });
  }
  return validators;
}
```


The author had written this in 2018 with `var i`. By the time the validators were called, `i` was `rules.length`, so every validator tried to access `rules[rules.length]`, which is `undefined`. Crashed.


Helena fixed it two ways and added both as documentation:


```
// Fix 1: use let (block scope)
function makeValidators(rules) {
  const validators = [];
  for (let i = 0; i &#x3C; rules.length; i++) {
    validators.push(function(value) {
      return rules[i].test(value);
    });
  }
  return validators;
}

// Fix 2 (cleaner): use rules.map
function makeValidators(rules) {
  return rules.map(rule => (value) => rule.test(value));
}
```


She preferred Fix 2: by avoiding the manual index loop entirely, she avoided the closure subtlety. `map` gives each iteration its own `rule` parameter, captured by the arrow function. No `i`, no shared loop variable, no chance of the closure-over-mutable-index bug.


The lesson she encoded in her stock review comment: "If you're writing a manual `for` loop with a closure inside it, consider whether `map` or `forEach` would express it more directly. The closure-over-loop-variable bug is almost never a real bug in 2026 because we use `let` and array methods. But if you have to write a manual loop, prefer `let` over `var`, and consider whether you really need the index."


## 4.7 Priya's Async Code Begins to Make Sense


Back to Priya at Lumen Edge. By her third week, she had read most of the Workers codebase. The pieces that initially confused her about `this` and closures were starting to resolve.


The pattern that had stumped her was this:


```
class InferenceProxy {
  async route(request: Request, env: Env, ctx: ExecutionContext): Promise&#x3C;Response> {
    const startTime = Date.now();

    try {
      const response = await this.callBackend(request, env);
      ctx.waitUntil(this.logMetric('success', Date.now() - startTime));
      return response;
    } catch (err) {
      ctx.waitUntil(this.logMetric('error', Date.now() - startTime));
      throw err;
    }
  }

  async logMetric(type: string, durationMs: number) {
    // ...
  }
}
```


Two things had confused her:


1. `ctx.waitUntil(...)` was being passed `this.logMetric(...)` which is a Promise. When was it bound?
2. The closure `Date.now() - startTime` was captured inside `waitUntil`'s argument. Did the closure work correctly across the async boundary?


Now she could answer both. (1) `this.logMetric(...)` is called as a method on `this` at that line, so the implicit-binding rule applied: inside `logMetric`, `this` was the `InferenceProxy` instance. The result of the call (a Promise) was passed to `waitUntil`. No `bind` needed. (2) The closure captured `startTime` lexically. The captured `startTime` was alive as long as the Promise was alive (which is the lifetime of the request processing). The async boundary did not break the closure; closures and async/await coexist naturally.


She also now understood why some methods in the codebase were arrow-function class fields and others were regular methods. The arrow versions were the ones being passed as callbacks (to `addEventListener`, to `setTimeout`, to library callbacks); the regular versions were the ones always called as `instance.method()`. The choice was deliberate and reflected how each method would be used.


The transformation was subtle but important. Priya could now read the code without consulting MDN or Stack Overflow for every line. She had the mental model. Specific calls might still need attention (Durable Objects, WebSocket hibernation, AsyncLocalStorage are still ahead), but the language layer was no longer the obstacle.


## 4.8 What's Coming


Part I ends here. You now have:


- The history and standards process (Chapter 1).
- The object and function model (Chapter 2).
- The value, coercion, and equality rules (Chapter 3).
- The scope, hoisting, `this`, and closure mechanics (this chapter).


Part II takes us into TypeScript, the surface most working JS programmers actually touch. We will treat TypeScript as a design tool that lets you express what your JavaScript code intends. Chapter 5 starts with the adoption history (why TypeScript won, when Flow lost, what tsc is doing under the hood). Chapter 6 covers the type-system fundamentals: literals, unions, intersections, narrowing, discriminated unions, exhaustiveness. Chapter 7 generics and inference. Chapter 8 type programming and where to stop. Chapter 9 practical configuration (the `tsconfig.json` decisions for 2026). Chapter 10 the JSDoc-typed JS path, which Helena uses for Crucible.


After that, Part III tackles async (the event loop, Promises, AbortController, AsyncLocalStorage, Streams). Then Part IV the runtime quadrant, Part V modules and tooling, Part VI the web platform, Part VII building services, Part VIII the AI era, Part IX production.


If you have read straight through, you have spent maybe 5-7 hours on Part I. Take a break before Part II if you want. The TypeScript material lands easier when the JavaScript foundation has had time to settle.


### AI Collaboration Sidebar: Morning Checklist


This is Priya's actual morning checklist before she starts reviewing AI-generated TypeScript for the Lumen Edge codebase. She built it incrementally over two months as Thread C bugs surfaced.


**Morning checklist (before reviewing any LLM-generated code):**


1. **Runtime context**: Is this code targeting Workers, Node, Bun, or Deno? Does the code use APIs available in that runtime? (Thread C lie #1.)
2. **Module system**: Does the file use ESM (`import`/`export`) consistently? No `require` mixed in? (Thread C lie #5.)
3. **Type signatures**: Are the TypeScript types using real library types (not invented ones)? Run `tsc --noEmit` and check. (Thread C lie #2.)
4. **Async patterns**: Every `async` function returns `Promise&#x3C;T>`. Every `await` has the right context. No mixed callbacks and Promises. (Thread C lie #3.)
5. **`this` discipline**: If a method is passed as a callback anywhere, is it bound or an arrow class field? Are there any extracted methods that lost their `this`?
6. **Over-engineering check**: Does the code introduce abstractions (factories, repositories, base classes) that the requirement does not ask for? If yes, simplify. (Thread C lie #4.)
7. **Library version match**: Does the code use the library version installed in `package.json`? React 19 vs 18, Next.js 15 vs 14, Tailwind 4 vs 3 are common LLM confusions. (Thread C lie #6.)


She runs through this list before merging any non-trivial AI-generated code. It takes 60 seconds and has caught dozens of bugs that would otherwise have shipped.


Notice that 5 of the 7 items are checkable mechanically (run TypeScript, run lint, check `package.json`). Items 1, 5, and 6 require human judgment. The 60-second checklist is what made AI-assisted coding productive at Lumen Edge instead of a constant source of bugs.


## 4.X Exercises


### Concept Check


**Q1.** What does this code log, and why?


```
function outer() {
  let x = 1;
  function inner() {
    console.log(x);
  }
  return inner;
}
const fn = outer();
fn();
```


Hint
After `outer` returns, what happens to `x`?


**Answer:** Logs `1`. `inner` is a closure over `outer`'s scope. When `outer` returns, it might seem that `x` should be discarded, but `inner` still holds a reference to `outer`'s scope, so `x` stays alive. When `fn()` is called later, `inner` looks up `x` from the captured scope and finds `1`.


This is the basic closure pattern: a function returned from another function carries its captured variables along with it. The captured variables outlive the call that created them.


**Q2.** What does this log, and why?


```
const obj = {
  name: 'Helena',
  greet: function() { return `Hi, ${this.name}`; },
  greetArrow: () => `Hi, ${this.name}`
};
console.log(obj.greet());
console.log(obj.greetArrow());
```


Hint
Arrow functions do not have their own `this`. What `this` does the arrow inherit from?


**Answer:**


```
Hi, Helena
Hi, undefined
```


`obj.greet()` calls `greet` as a method (implicit binding rule), so `this` is `obj`. The function reads `this.name`, finds `'Helena'`, returns the greeting.


`obj.greetArrow()` calls an arrow function. Arrow functions do not have their own `this`; they inherit from the enclosing lexical scope. The arrow is defined in the module's top-level scope (or function scope, depending on context). In ES modules and strict-mode top-level code, `this` at the module top level is `undefined`, so `this.name` is undefined (logging as `'undefined'` in the template literal).


Lesson: do not use arrow functions for object methods that need `this`. Use regular `function` or method shorthand (`greet() { ... }`).


**Q3.** Why does this code log `[3, 3, 3]` instead of `[0, 1, 2]`?


```
const fns = [];
for (var i = 0; i &#x3C; 3; i++) {
  fns.push(function() { return i; });
}
console.log(fns.map(fn => fn()));
```


How do you fix it?


Hint
`var` is function-scoped. All three closures capture the same `i`.


**Answer:** `var i` is function-scoped (or in this case, scoped to the enclosing function or the module). There is one `i` variable, shared by all three closures. The loop runs to completion before any closure is called. By the time `fns[0]()` runs, `i` is `3`. All three closures look up the same `i` and see `3`.


Fix 1: use `let i`, which creates a per-iteration block-scoped `i`:


```
for (let i = 0; i &#x3C; 3; i++) {
  fns.push(function() { return i; });
}
console.log(fns.map(fn => fn())); // [0, 1, 2]
```


Fix 2: use array methods that give each iteration its own parameter:


```
const fns = [0, 1, 2].map(i => () => i);
console.log(fns.map(fn => fn())); // [0, 1, 2]
```


Both fixes work. `let` is the minimal-diff fix for existing code; `map` is cleaner for new code.


**Q4.** Predict whether each access produces a value, `undefined`, or a ReferenceError. Explain why.


```
console.log(a);
console.log(b);
console.log(c);
var a = 1;
let b = 2;
const c = 3;
```


Hint
`var` is hoisted with `undefined`. `let` and `const` are in the TDZ before their declarations.


**Answer:**


- `console.log(a)`: logs `undefined`. `var a` is hoisted to the top of the scope and initialized to `undefined` before any code runs. The assignment `a = 1` runs later.
- `console.log(b)`: throws `ReferenceError: Cannot access 'b' before initialization`. `let b` is hoisted but in the temporal dead zone until its declaration runs.
- `console.log(c)`: same as `b`, throws `ReferenceError`. `const` has the same TDZ behavior as `let`.


This is one of the reasons modern JavaScript prefers `let` and `const` over `var`: the TDZ catches use-before-declare bugs that `var` would silently allow.


**Q5.** A teammate writes this code and is confused why `this` does not refer to the user:


```
class User {
  constructor(name) {
    this.name = name;
  }
  greetLater() {
    setTimeout(function() {
      console.log(`Hi from ${this.name}`);
    }, 100);
  }
}
const u = new User('Priya');
u.greetLater();
```


Explain the bug and offer two fixes.


Hint
What's `this` inside a regular function called by `setTimeout`?


**Answer:**


The bug: inside the `setTimeout` callback, `this` is determined by how `setTimeout` calls its argument. `setTimeout` calls the function with no special `this` binding, so the default-binding rule applies (Rule 4 in §4.4). In strict mode (which classes are always in), the default `this` is `undefined`, so `this.name` throws `TypeError: Cannot read properties of undefined`.


Fix 1: use an arrow function. Arrow functions inherit `this` from the enclosing scope. `greetLater`'s `this` is the user instance, so the arrow captures that.


```
greetLater() {
  setTimeout(() => {
    console.log(`Hi from ${this.name}`);
  }, 100);
}
```


Fix 2: capture `this` in a local variable.


```
greetLater() {
  const self = this;
  setTimeout(function() {
    console.log(`Hi from ${self.name}`);
  }, 100);
}
```


This was the standard idiom before arrow functions. It still works but is no longer idiomatic in 2026 code.


Fix 1 (arrow) is the modern preference and is what AI-generated code should produce. If the LLM produces Fix 2, that is acceptable but dated.


**Q6.** Without running the code, predict the output:


```
function f() {
  console.log(typeof g);  // line A
  if (true) {
    function g() {}
  }
}
f();
```


In strict mode (e.g., inside a module), what does line A log? In sloppy mode? Why is this a reason to avoid function declarations inside blocks?


Hint
Strict-mode block-level function declarations are block-scoped. Sloppy mode is implementation-defined.


**Answer:**


In strict mode (modules, classes): line A logs `'undefined'`. The function declaration `function g() {}` is block-scoped to the `if` block, not visible outside it. At line A (which is before the block), `g` is not yet declared (no hoisting outside the block).


In sloppy mode: behavior is implementation-defined and varies across engines. Historically, some engines hoisted block-level functions to the enclosing function scope (Annex B legacy semantics), so `g` was visible at line A. Modern engines may behave inconsistently.


This is why we avoid function declarations inside blocks. The behavior depends on strict mode and engine version, and the right answer is unintuitive. Use arrow function expressions assigned to consts inside blocks; their behavior is consistent (TDZ until declaration).


### Application Problems


**Q1.** Write a function `once(fn)` that returns a new function. The new function, when called the first time, calls `fn` and returns the result. On subsequent calls, it returns the cached result without calling `fn` again.


**AI-collaboration sub-question:** If the LLM uses a global variable to store the cached result, why is that wrong? What is the correct closure-based pattern?


Hint
Use a closure over `called` and `result` variables.


**Answer:**


```
function once(fn) {
  let called = false;
  let result;
  return function(...args) {
    if (!called) {
      result = fn(...args);
      called = true;
    }
    return result;
  };
}

const init = once(() => {
  console.log('initializing');
  return 42;
});

console.log(init()); // 'initializing'\n42
console.log(init()); // 42 (no 'initializing' log)
console.log(init()); // 42
```


The closure captures `called` and `result`. Each call to `once(fn)` creates a *fresh* pair of variables, so different `once`-wrapped functions do not share cache state.


For the AI sub-question: if the LLM uses a global variable, the cache is shared across all `once`-wrapped functions. Calling `once(funcA)` and then `once(funcB)` would write to the same cache, so the second call to `funcB`'s wrapper would return `funcA`'s result. The closure-based pattern keeps state per-wrapper, which is what the semantics require. This is a common bug pattern: state that should be per-instance accidentally becomes global. The closure makes the state correctly scoped.


**Q2.** Implement a simple `debounce` function. `debounce(fn, ms)` returns a function that, when called, schedules `fn` to run after `ms` milliseconds. If the wrapper is called again before `ms` elapses, the previous schedule is cancelled and the timer restarts.


**AI-collaboration sub-question:** The LLM produces a version using `setTimeout` but forgets to use `clearTimeout`. What happens at runtime?


Hint
Use closure over a `timer` variable. Cancel and restart on each call.


**Answer:**


```
function debounce(fn, ms) {
  let timer = null;
  return function(...args) {
    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      fn(...args);
    }, ms);
  };
}

// Usage
const log = debounce((msg) => console.log(msg), 300);
log('a');
log('b');
log('c');
// 300ms later, logs only 'c'
```


The closure captures `timer`. Each call clears any pending timer and schedules a new one. Only the last call within `ms` window actually runs.


For the AI sub-question: without `clearTimeout`, each call schedules a new timer without cancelling the previous one. After three rapid calls, three timers fire, logging `a`, `b`, `c` (each `ms` after its scheduling). That defeats the purpose of debouncing. The `clearTimeout` is essential. AI-generated debounce implementations frequently miss this; double-check that the previous timer is cancelled.


**Q3.** A user provides this code that runs at server startup:


```
const config = loadConfig();
const handlers = config.routes.map(function(route) {
  return function(request) {
    return handleRoute(route, request);
  };
});
```


Explain what `route` refers to inside the inner function. Why does this work as intended (each handler captures its own route)? Compare with the closure-in-loop bug from §4.5.


**AI-collaboration sub-question:** If you rewrote this using a `for (var i = 0; i &#x3C; config.routes.length; i++)` loop with the inner function building `handleRoute(config.routes[i], request)`, would it work? Why or why not?


Hint
Array `.map` gives each iteration its own `route` parameter. A `for` loop with `var i` shares one `i` across iterations.


**Answer:**


Inside the inner function, `route` refers to the `route` parameter of the outer `function(route)`. Array `.map` calls the callback once per element, with a fresh local `route` parameter each call. Each inner function captures *its own* iteration's `route`. So `handlers[0]` captures the first route, `handlers[1]` the second, etc.


This is different from the closure-in-loop bug because `.map`'s callback has a fresh parameter each call. The parameter is per-invocation; closures over the parameter are per-invocation.


For the AI sub-question: rewriting with `for (var i = 0; ...)` would *break*. The closures would all share one `i` (function-scoped). By the time any handler is called, `i` is `config.routes.length`, so `config.routes[i]` is `undefined`. The fix is either `let i` (per-iteration binding) or sticking with `.map`. This is exactly the bug Helena fixed in Section 4.6. AI-generated code often uses `.map` correctly but reaches for `for` when iteration logic gets slightly more complex; if that happens, ensure `let` is used.


**Q4.** Implement a `memoize` function that caches results based on arguments. `memoize(fn)` returns a wrapper that, on each call, checks if it has seen those arguments before and returns the cached result if so. Handle multiple-argument functions.


**AI-collaboration sub-question:** What is wrong with using `JSON.stringify(args)` as the cache key? Give two specific failure cases.


Hint
Use a Map keyed by argument signature. JSON.stringify is one option for signature; consider alternatives.


**Answer:**


```
function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const slowAdd = (a, b) => { /* expensive */; return a + b; };
const fastAdd = memoize(slowAdd);
console.log(fastAdd(1, 2)); // computes
console.log(fastAdd(1, 2)); // cached
```


For the AI sub-question: `JSON.stringify` as a cache key fails in at least two ways:


1. **Objects with identical content but different key orders**: `JSON.stringify({a:1,b:2})` and `JSON.stringify({b:2,a:1})` produce different strings. The memo would treat structurally-equal arguments as distinct.
2. **Non-JSON-safe arguments**: functions (serialize to `undefined`), Symbols (drop), `BigInt` (throws), `Date` (serializes to ISO string, loses type), circular references (throws). Any function with these argument types breaks the memo.


A more robust memoize uses a structural-equality library or a tree of Maps (one per argument position). For most application code, `JSON.stringify` is acceptable with the caveats above. For library code, do it properly.


### Think Deeper


**Q1.** This chapter said "closures are how JavaScript does everything." Argue that this overstates the case. Then argue it understates it. Where do you land?


**Discussion:** Overstate case: many JavaScript programs use closures only incidentally. A simple `add(a, b)` function does not capture anything from its scope. A `class` method does not really need closures (the `this` binding handles state). Generators do not use closures in the way the chapter describes (they have their own resumable-state mechanism). Modules with `import`/`export` provide encapsulation without closures. The claim "closures are everything" is over-eager.


Understate case: every callback in JavaScript is potentially a closure. Every Promise `.then` and `.catch` chain captures local state. Every event listener can capture surroundings. Every React component is a closure (component functions capture props and state and pass them to event handlers and effects). Every async function captures its variables across await boundaries. The async-first, callback-heavy nature of JavaScript means that closures are pervasive even when programmers do not consciously think about them. They are the default, not the exception.


Where to land: closures are not literally how *everything* works, but they are how the *interactive* and *async* parts work. Code that is purely synchronous and class-method-based may use closures rarely; code that handles events, network I/O, timers, or component re-renders uses closures constantly. Given that the dominant 2026 JavaScript workload is async and reactive, closures are a foundation for most working code.


The deeper point: closures are not just an implementation detail of "function captures variables." They are the unifying mechanism that lets you express stateful behavior without classes. Every time you write a callback that uses something from its surroundings, you are using a closure. JavaScript's design assumes this is the natural way to express interactive logic. Languages without closures (early Go, in some sense; though Go has closures too now) have to express the same patterns with explicit state-passing, which is more verbose.


**Q2.** Argue that JavaScript's `this` was a design mistake. Then defend the design. Which view does the working 2026 programmer hold?


**Discussion:** Mistake case: `this` is a hidden parameter that depends on call-site rules. The four-rule precedence (`new`, explicit, implicit, default) is too much to remember. Arrow functions added a fifth case (no own `this`, inherit lexically). Extracting a method silently loses the binding. Every junior programmer spends a day debugging `this` issues. Languages without `this`-like dynamics (Rust, Python with self as explicit parameter) avoid this entire category of bugs.


Design case: `this` lets JavaScript express object-oriented code with the dot syntax everyone knows (`obj.method()`). Without `this`, every method would need to take the object as an explicit argument, which is more verbose. Arrow functions' lexical `this` solves the most common pain point (callbacks losing binding). In practice, the four rules collapse to: "use `this` inside methods, use arrow functions for callbacks that need outer `this`," and most programmers handle this fine.


Working programmer's view: in 2026, the rules are well-known and the patterns (arrow class fields, bound callbacks, structural-type style) handle most cases. `this` is annoying in casual code (assigning a method to a variable, passing a method as a callback) and invisible in disciplined code (using arrow class fields, never extracting methods without binding). The working programmer treats `this` as a language quirk to be respected, not a feature to fight. Style guides and linters catch most mistakes.


The deeper lesson: language features that look "wrong" often have a context where they were the right choice. `this` made sense in 1995 when JavaScript was meant to feel Java-ish. The Java-ish surface won the language popular acceptance; the costs were paid later. We are now in the "later" phase, and the costs are real but bearable.


**Q3.** Closures hold variables alive. When a JavaScript runtime decides to free memory, it must determine that no closure can still reach a variable. This is what garbage collection does. Argue that closures are a memory hazard. Then argue they are not. What disciplines does the book recommend?


**Discussion:** Hazard case: closures can keep large objects alive longer than intended. A long-lived event handler that captures a big config object keeps that object alive for the handler's lifetime. A module-level callback that captures a request-scoped state keeps the request alive for the module's lifetime. Memory leaks in single-page applications are often "I attached a handler that captures the component, and forgot to detach when the component unmounted." The captured state is the leak source.


Not-hazard case: modern JavaScript engines optimize closures aggressively. The captured environment is shared among all closures created in a scope, not duplicated. Garbage collection is efficient at tracing closures. Most application code does not allocate enough closures or capture enough to matter. The hazard cases are real but specific (long-lived handlers, global event listeners, infinite-lifetime services). With discipline, they are avoidable.


Disciplines the book recommends:


1. **Detach handlers when the owner is destroyed.** React `useEffect` returns a cleanup function for this; Web Components have `disconnectedCallback`; raw DOM listeners need explicit `removeEventListener`.
2. **Capture minimally.** If a closure needs one property of a big object, capture the property, not the object.
3. **Beware of forever-callbacks.** A `setInterval` that captures request state will keep the state alive for the interval's lifetime, which is forever.
4. **Use `WeakMap` for cache-like associations.** WeakMap lets keys be GC'd when only the WeakMap references them.
5. **Profile when in doubt.** Chrome DevTools and Node's `--inspect` show retained sizes. Memory issues are concrete; debugging them with tools beats theorizing.


These disciplines are not closure-specific; they are general resource-management disciplines that closures occasionally make visible. Languages without closures have analogous issues (Go has goroutine leaks; Python has reference cycles). Closures are not uniquely hazardous; they just bring memory management to the attention of programmers who would otherwise ignore it.


## Chapter Summary


JavaScript uses lexical scope: variable references resolve to the surrounding source, not the call chain. Scopes nest, and the scope chain links each function to its enclosing scope. `let` and `const` are block-scoped; `var` is function-scoped and is no longer used in modern code. The TDZ catches use-before-declare for `let` and `const`; `var` silently produces `undefined`.


Hoisting moves declarations to the top of their scope at parse time. Function declarations are fully hoisted (callable before the line they appear on). `var` is hoisted with initial value `undefined`. `let` and `const` are hoisted into the TDZ. Modern style avoids hoisting subtleties by declaring before use.


The `this` keyword follows four rules in precedence order: `new` binding, explicit binding (`call`/`apply`/`bind`), implicit binding (method call), default binding (undefined in strict mode). Arrow functions do not have their own `this`; they inherit lexically. Modern style uses arrow class fields when methods need to be passed as callbacks; regular methods when always called via `instance.method()`.


Closures are functions that capture variables from their enclosing scope. The captured environment is alive as long as the closure is. Closures power event handlers, module patterns, React hooks, async callbacks, and a long list of other JavaScript idioms. The late-binding-in-loops bug (closures sharing a `var` index) is fixed by using `let` or array methods. Modern engines optimize closures aggressively; memory hazards are real but avoidable with discipline.


Priya now understands the language layer of the Lumen Edge codebase. Helena's reviewer instinct catches closure and `this` bugs that AI-generated code introduces, especially around method extraction and loops. The morning checklist Priya developed (7 items, 60 seconds) handles 90% of the Thread C lies before they ship.


Part I ends here. Part II takes us into TypeScript. Chapter 5 starts with the adoption history and the gradual-typing thesis. We will build up the type system layer by layer, justify the "TypeScript-first" doctrine for 2026, and ship out of Part II with a configuration (`tsconfig.json`) that you can carry into any new project.

© Socratopia — socratopia.app← PreviousValues, Coercion, and EqualityNext →Why TypeScript Won the JS World•*Priya's seven-item, sixty-second morning checklist already blocks ninety percent of the Thread C lies before they ship, and Helena's reviewer instinct catches the closure and this bugs AI-generated code keeps reintroducing — Part I closes here, Chapter 5 opens TypeScript; ready to cross over with her?

Download FreeSocratopia · No reading required · No language barrier