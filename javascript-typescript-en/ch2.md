# Chapter 2: The JS Mental Model: Objects, Prototypes, First-Class Functions


There is a moment in every JavaScript programmer's learning curve when something clicks and the language stops feeling random. For some people it happens when they understand closures. For others it happens when they realize `this` is just a hidden parameter. For Priya Iyer, it happened the afternoon she finally understood what `class` actually does in JavaScript.


She had been reading the Cloudflare Workers code at Lumen Edge for two weeks. She kept hitting code like this:


```
class InferenceProxy {
  constructor(env: Env) {
    this.env = env;
  }
  async route(request: Request): Promise&#x3C;Response> {
    // ...
  }
}
```


She knew what this code did. She had written hundreds of classes in Go and Java and Python. But she did not understand *what JavaScript was actually doing when it ran this code*. Her Go training said: a class is a layout in memory, with methods compiled into a vtable, dispatched at runtime through a known offset. Her Python training said: a class is a callable object whose call returns a new instance, with method resolution through `__mro__`. What was JavaScript doing?


The answer, which this chapter will build out carefully, is that JavaScript is not really doing what `class` looks like it is doing. JavaScript has objects. JavaScript has functions. JavaScript has prototypes. The `class` keyword is a thin convenience over those three primitives, and once you understand the primitives, the entire object-oriented surface of the language resolves into something you can reason about directly.


This is the chapter that gives you the mental model. We are going to be patient. We will build up from "everything is an object" through "functions are values" to "prototypes are how inheritance works." By the end, you will be able to predict what JavaScript does when it executes `new Foo()`, and you will see why every other quirk of the language flows from this small set of decisions.


## 2.1 Everything Is an Object (Almost)


In JavaScript, almost everything is an object. The exceptions are the seven primitive types: `undefined`, `null`, `boolean`, `number`, `string`, `symbol`, and `bigint`. Everything else, every array, every function, every regular expression, every date, every promise, is an object.


What does "object" mean? In JavaScript, an object is a collection of key-value pairs. Keys are strings or symbols. Values are anything (primitives or other objects). That is the whole definition. Open a REPL:


```
const point = { x: 3, y: 4 };
console.log(point.x);        // 3
console.log(point['x']);     // 3 (equivalent to dot access)
point.z = 5;                  // add a new property
delete point.y;               // remove a property
console.log(Object.keys(point)); // ['x', 'z']
```


The object `point` is a hash map. You can add properties at any time. You can remove properties. You can iterate over the keys. There is no class declaration anywhere. The shape of `point` is exactly the keys you have put on it.


This is the first thing that surprises programmers coming from Go or Java. In those languages, a struct or class has a fixed shape decided at compile time. In JavaScript, the shape of an object is whatever the runtime happens to have put on it by now. The shape can change every time the program runs.


### Arrays Are Objects with Numeric Keys


Watch this:


```
const arr = ['a', 'b', 'c'];
console.log(arr[0]);          // 'a'
console.log(arr['0']);        // 'a' too (the key was a string all along)
console.log(typeof arr);      // 'object'
arr.banana = 'fruit';         // yes, you can do this
console.log(arr.length);      // 3 (length doesn't count non-numeric keys)
console.log(arr.banana);      // 'fruit'
console.log(Object.keys(arr));// ['0', '1', '2', 'banana']
```


An array in JavaScript is an object whose keys happen to be numeric strings, plus a special `length` property that tracks the highest numeric index plus one. The fact that arrays look like contiguous memory in other languages is a JavaScript-engine optimization: V8 will use a dense array representation when it sees you using an object only with numeric keys in order, but the *semantics* of the array are always "object with numeric keys." If you do `arr.banana = 'fruit'`, V8 may quietly switch to a less-efficient backing representation. The fact that you can do this at all is what we mean when we say JavaScript objects are bags of properties.


This is also why `typeof arr` returns `'object'`. The runtime literally treats it as an object. There is an `Array.isArray()` function specifically because you cannot distinguish arrays from non-arrays using `typeof`.


### Functions Are Objects Too


Here is the next surprise:


```
function greet(name) {
  return `Hello, ${name}!`;
}
greet.author = 'Priya';
console.log(greet.author);    // 'Priya'
console.log(greet.name);      // 'greet' (functions automatically get a .name property)
console.log(greet.length);    // 1 (number of declared parameters)
console.log(typeof greet);    // 'function'
```


A function in JavaScript is an object that happens to also be callable. You can attach properties to functions. You can pass them around. You can store them in variables. You can put them in arrays. They are values, the same way `42` and `"hello"` are values.


`typeof` returns `'function'` for functions, but this is a special case in the `typeof` operator, not because functions are not objects. They are objects. They are just objects you can also call by suffixing them with parentheses.


This is the meaning of "first-class functions." In JavaScript, functions are first-class values: they can be assigned to variables, passed as arguments, returned from other functions, and stored in data structures. Many languages have this now (Python, Ruby, Go, Rust), but JavaScript had it from day one, and the language's API design assumes it pervasively. When you call `array.map(callback)`, you are passing a function as a value. When you call `setTimeout(callback, 1000)`, same thing. The entire async I/O model of JavaScript depends on functions being passable as values.


## 2.2 Property Lookup and the Prototype Chain


Here is where it gets interesting. When you read a property from an object, JavaScript does something subtle.


```
const point = { x: 3, y: 4 };
console.log(point.toString()); // '[object Object]'
```


Wait. We never defined `toString` on `point`. Where did it come from?


It came from `point`'s **prototype**. Every object in JavaScript has an internal property called `[[Prototype]]` (the brackets indicate it is an internal-only slot, not directly accessible in older JS). The `[[Prototype]]` is another object, or `null`. When you read a property from an object, JavaScript first checks the object itself; if the property is not there, it checks the prototype; if not there, the prototype's prototype; and so on until it hits `null`.


This chain of prototypes is the **prototype chain**. It is JavaScript's mechanism for inheritance. There are no classes in this story. There are just objects, with `[[Prototype]]` links between them.


You can inspect a prototype directly:


```
const point = { x: 3, y: 4 };
console.log(Object.getPrototypeOf(point) === Object.prototype); // true
```


That confirms it directly: the prototype of every object literal `{...}` is `Object.prototype`. `Object.prototype` is itself an object, and *its* `[[Prototype]]` is `null`. That is the end of the chain.


`Object.prototype` has methods on it: `toString`, `hasOwnProperty`, `isPrototypeOf`, `valueOf`, and a handful of others. When you call `point.toString()`, JavaScript does this:


1. Look on `point` for `toString`. Not there.
2. Look on `point`'s prototype (which is `Object.prototype`) for `toString`. Found it. Call it.


That is the whole mechanism.


### Visualizing the Chain


Let's draw the chain explicitly. For an array:


```
const arr = [1, 2, 3];
console.log(Object.getPrototypeOf(arr) === Array.prototype);          // true
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype); // true
console.log(Object.getPrototypeOf(Object.prototype));                 // null
```


So the chain is: `arr` → `Array.prototype` → `Object.prototype` → `null`.


When you call `arr.map(...)`, JavaScript finds `map` on `Array.prototype`. When you call `arr.toString()`, JavaScript first finds `toString` on `Array.prototype` (arrays override the default `toString` to join with commas); if `Array.prototype` did not have it, JavaScript would have gone up to `Object.prototype`.


For a function:


```
function greet() {}
console.log(Object.getPrototypeOf(greet) === Function.prototype);          // true
console.log(Object.getPrototypeOf(Function.prototype) === Object.prototype); // true
```


So functions go: `greet` → `Function.prototype` → `Object.prototype` → `null`. `Function.prototype` has `call`, `apply`, `bind`, and `toString` on it. That's why you can do `greet.call(this, args)` even though you never defined `call` anywhere.


For a string primitive:


```
const s = 'hello';
console.log(s.toUpperCase()); // 'HELLO'
```


But `s` is a primitive, not an object. How does it have methods? The answer: JavaScript transparently *wraps* the primitive in a `String` object whenever you access a property on it, calls the method, and discards the wrapper. The wrapper has prototype `String.prototype`, which has `toUpperCase`, `slice`, `indexOf`, and so on. This is called "boxing." It is an optimization detail that you almost never have to think about, but it explains why `'hello'.toUpperCase()` works even though strings are not objects.


### Definition: Prototype chain


The **prototype chain** of an object is the linked list of objects you traverse when looking up a property: the object itself, then its `[[Prototype]]`, then *that* object's `[[Prototype]]`, and so on, until you reach `null`. Property lookup walks this chain and returns the first match.


In plain language: every object inherits behavior from another object, and that other object inherits from yet another, until you reach the root. Methods you call are looked up at runtime through this chain. Adding a method to a prototype object makes it available on every object that has that prototype in its chain.


This is **prototypal inheritance**. There are no classes. There are just objects linked by prototype.


### Common Misconception


A common misconception, especially among programmers coming from Java or C#, is that the `[[Prototype]]` of an object is the same thing as its "type" or "class." It is not. The `[[Prototype]]` is just another object. You can change it at runtime (`Object.setPrototypeOf(obj, otherObj)`, though this is slow and generally discouraged). You can have two objects with the same prototype that have completely different shapes, because shapes in JavaScript are determined by which properties you actually set, not by any class declaration.


The other common misconception is that the prototype chain has performance characteristics like a Java method dispatch table. It does not. Walking the prototype chain at runtime would be too slow if engines did it naively, so engines like V8 cache property lookups aggressively. The first time you read `arr.map`, the engine walks the chain; the second time, it remembers where `map` was found and skips the walk. This is called "inline caching" and it is what makes JavaScript performance acceptable. But the semantics is still "walk the chain"; the cache is an optimization.


## 2.3 Constructor Functions: Before Classes


In JavaScript before ES6 (so, before 2015), the standard way to create a "class-like" thing was a constructor function. This pattern is still everywhere in older code and you need to recognize it.


```
function Point(x, y) {
  this.x = x;
  this.y = y;
}

Point.prototype.distance = function() {
  return Math.sqrt(this.x ** 2 + this.y ** 2);
};

const p = new Point(3, 4);
console.log(p.distance()); // 5
```


Watch what is happening:


1. `Point` is a regular function. There is no `class` keyword.
2. `Point.prototype` is an object, automatically created when you defined `Point`. Every function in JavaScript has a `.prototype` property which is an object intended to be used as the prototype for instances created with `new`.
3. We added `distance` to `Point.prototype`. Now any object whose `[[Prototype]]` is `Point.prototype` will see `distance`.
4. `new Point(3, 4)` does four things, in order:
a. Create a fresh empty object.
b. Set its `[[Prototype]]` to `Point.prototype`.
c. Call `Point` as a function, with `this` bound to the new object.
d. Return the new object (unless the function explicitly returns a different object).


So `p` is an object with own properties `x` and `y`, and prototype `Point.prototype`. When you call `p.distance()`, JavaScript looks for `distance` on `p` (not there), then on `p`'s prototype (which is `Point.prototype`, and `distance` is there). Found. Call it with `this` bound to `p`.


This is the entire object-oriented model of JavaScript before ES6. Every class-like pattern was built out of constructor functions and prototypes. Every Java-style "inheritance" was achieved by manipulating prototype chains directly.


### The `new` Keyword Step by Step


Let's be very precise about what `new` does. The above four steps can be written out as a function (for educational purposes; do not actually write `myNew` in real code):


```
function myNew(Constructor, ...args) {
  const obj = Object.create(Constructor.prototype); // step 1+2
  const result = Constructor.apply(obj, args);       // step 3
  return (typeof result === 'object' &#x26;&#x26; result !== null) ? result : obj; // step 4
}

const p = myNew(Point, 3, 4);
console.log(p.distance()); // 5
```


`Object.create(proto)` creates a new object whose `[[Prototype]]` is `proto`. `Constructor.apply(obj, args)` calls `Constructor` with `this` bound to `obj` and the rest of the arguments spread. If `Constructor` returns an object explicitly, `new` returns that; otherwise, it returns the freshly-created object. This step-4 detail is rarely important but it explains the behavior of certain old factory patterns.


Notice that there is nothing magical here. `new` is just a four-step recipe. Once you internalize the recipe, JavaScript's object-oriented surface becomes transparent.


## 2.4 The `class` Keyword: Syntactic Sugar


ES6 added the `class` keyword. Some people interpreted this as "JavaScript got classes." A more accurate description is "JavaScript got a nicer syntax for the constructor-function-plus-prototype pattern."


Compare:


```
// ES5-style
function Point(x, y) {
  this.x = x;
  this.y = y;
}
Point.prototype.distance = function() {
  return Math.sqrt(this.x ** 2 + this.y ** 2);
};
```


```
// ES6-style
class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  distance() {
    return Math.sqrt(this.x ** 2 + this.y ** 2);
  }
}
```


These two snippets produce *almost the same* runtime behavior. The differences are subtle but worth knowing:


1. `class` declarations are hoisted into the temporal dead zone (TDZ), the same way `let` and `const` are. You cannot use them before the declaration line, but the mechanism is TDZ, not lack-of-hoisting. Function declarations, by contrast, are hoisted *and* initialized, so they can be called before their declaration.
2. Methods defined in a `class` body are non-enumerable by default, while methods attached to `.prototype` in ES5 style are enumerable. (`Object.keys(Point.prototype)` differs.)
3. `class` methods always run in strict mode, regardless of the surrounding context.
4. A `class` cannot be called without `new`. You will get a TypeError. Constructor functions can be called as plain functions (with `this` undefined or the global object), which is usually a bug but is legal.


But the *fundamental* model is the same. `class Point { ... }` creates a function called `Point`, with a `Point.prototype` object that has `distance` on it. `new Point(3, 4)` does the four-step recipe. Property lookup walks the prototype chain. There is no class system underneath. There is only the prototype chain.


You can verify this:


```
class Foo {
  bar() { return 'hi'; }
}

console.log(typeof Foo);                     // 'function'
console.log(Foo.prototype.bar);              // [Function: bar]
const f = new Foo();
console.log(Object.getPrototypeOf(f) === Foo.prototype); // true
```


`Foo` is a function. `Foo.prototype` is a regular object. `f` is an instance. It is the same machinery, with a nicer syntax.


### Class Fields and Methods


Modern JavaScript (ES2022 and later) added several more features to classes that bring them closer to what programmers from other languages expect:


```
class Counter {
  count = 0;              // instance field
  static instances = 0;   // static field
  #secret = 42;            // private field

  constructor() {
    Counter.instances++;
  }

  increment() {
    this.count++;
    return this.#secret;   // can access private from inside
  }

  static reset() {
    Counter.instances = 0;
  }
}

const c = new Counter();
c.increment();
console.log(c.count);            // 1
console.log(Counter.instances);  // 1
// console.log(c.#secret);       // SyntaxError: private from outside
```


Class fields (`count = 0`) are initialized for every instance in the constructor. Static fields and methods live on the class function itself (`Counter.instances`, `Counter.reset()`) rather than on instances. Private fields (`#secret`) are truly private at the language level: they cannot be accessed from outside the class body, even via reflection. The `#` syntax is part of the field name, not a separate access modifier; private names are looked up via a lexically-keyed `[[PrivateName]]` internal slot installed on each instance, so the binding is scoped to the class body that declared it.


Private fields are stored in a separate hidden slot per instance, not on the prototype. So you cannot accidentally enumerate them with `Object.keys`. This is a genuine language-level encapsulation feature, not a convention like the old `_underscore` prefix.


### Inheritance with `extends`


JavaScript classes can extend other classes:


```
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  speak() {
    return `${this.name} barks`;
  }
  parentSpeak() {
    return super.speak(); // call the parent's method
  }
}

const d = new Dog('Rex');
console.log(d.speak());        // 'Rex barks'
console.log(d.parentSpeak());  // 'Rex makes a sound'
```


`extends` sets up the prototype chain. After this declaration, `Dog.prototype` has `Animal.prototype` as its `[[Prototype]]`. So `d`'s prototype chain is: `d` → `Dog.prototype` → `Animal.prototype` → `Object.prototype` → `null`. When you call `d.speak()`, JavaScript finds it on `Dog.prototype` and uses that. If you renamed `Dog`'s `speak` away, `d.speak()` would find `Animal.prototype.speak` instead.


`super.speak()` is special. It looks for `speak` starting at `Dog.prototype`'s `[[Prototype]]` (so, `Animal.prototype`), bypassing `Dog.prototype`. This is how you "call the parent class's method."


The `super` keyword is a small piece of compiler magic. It is not just a variable holding the parent class; it is a special form that the JavaScript engine resolves at parse time, tied to the lexical position of the call. You cannot easily fake `super` in user code.


### Definition: Sugar vs primitive


A piece of language syntax is **sugar** if it is shorthand for a longer form that uses only more-primitive constructs. JavaScript's `class` keyword is sugar over functions and prototypes: every `class` declaration could be rewritten using `function`, `prototype`, and `Object.create`, with no loss of semantic power. (You would lose the strict-mode enforcement and the `new`-required check, but you could simulate those with care.)


In plain language: `class` is a nicer way to write something JavaScript could already do. The runtime does not have a separate "class system" parallel to its "object system." It only has objects and functions, and `class` syntax produces standard objects and functions.


This matters because TypeScript builds on this primitive. When TypeScript says "this is a class-typed value," it is asserting properties about the prototype chain at the JS level. When library code reaches into prototypes (which some libraries do for legitimate reasons), the operations make sense in the primitive model, not in a hypothetical class system that JavaScript does not have.


## 2.5 Object Creation Without `new`: Factories and Object.create


There are several other ways to create objects, each with different trade-offs.


**Object literal**: the simplest. Just write `{...}`.


```
const point = { x: 3, y: 4, distance() { return Math.sqrt(this.x**2 + this.y**2); } };
```


The downside: every time you create one of these, you make a fresh copy of `distance`. With many instances, this wastes memory.


**Factory function**: a regular function that returns an object.


```
function makePoint(x, y) {
  return {
    x, y,
    distance() { return Math.sqrt(this.x**2 + this.y**2); }
  };
}
const p = makePoint(3, 4);
```


This has the same memory issue, but allows for closures (private variables captured by the methods) without the `class` syntax. We will see closure-based factories in Chapter 4.


**`Object.create(proto)`**: creates an object with a specified prototype.


```
const pointPrototype = {
  distance() { return Math.sqrt(this.x**2 + this.y**2); }
};
const p = Object.create(pointPrototype);
p.x = 3;
p.y = 4;
console.log(p.distance()); // 5
```


This separates the "what does the object inherit" from "what own properties does it have." It is the most direct way to use JavaScript's prototypal model without going through constructor functions or classes.


**Class instance**: what we covered above.


```
const p = new Point(3, 4);
```


Which to use? In modern JavaScript (and especially TypeScript), classes are the conventional choice when you have many instances sharing methods, when you want inheritance, or when you want private fields. Object literals are right for one-off plain-data objects. Factory functions are right when you want closure-based privacy or when you do not want users to need `new`. `Object.create` is rare in application code but appears in library code that needs precise prototype control.


## 2.6 The Value/Reference Story


JavaScript has two semantic categories for its values: primitives are passed by value, objects are passed by reference.


```
let a = 1;
let b = a;
b = 2;
console.log(a); // 1, unchanged

let obj1 = { val: 1 };
let obj2 = obj1;
obj2.val = 2;
console.log(obj1.val); // 2, changed (same object!)
```


`a` and `b` are independent primitives. Assigning `b = a` copies the primitive value. Mutating `b` does not affect `a`.


`obj1` and `obj2` are two variables pointing at the *same* object. Assigning `obj2 = obj1` copies the *reference*, not the underlying object. Mutating through either reference changes the shared object.


This is the source of an enormous fraction of JavaScript bugs. If you pass an object to a function and the function mutates the object, the mutation is visible to the caller. If you store an object in two variables and mutate through one, the other sees the change. If you want a copy, you have to make one explicitly:


```
const original = { a: 1, b: 2 };
const shallowCopy = { ...original };          // spread copies own enumerable props
const shallowCopy2 = Object.assign({}, original);
const deepCopy = structuredClone(original);    // for nested objects
```


`structuredClone` is the modern (and reliable) way to deep-clone in 2026. It handles cycles, dates, regexes, typed arrays, and most built-in types. It does *not* clone functions (they throw `DataCloneError`), DOM nodes outside Transferable contexts, class prototypes (a class instance comes back as a plain `Object`), or Symbol-keyed properties (which are silently dropped). The older idiom `JSON.parse(JSON.stringify(obj))` works for simple cases but breaks on dates, regexes, undefined values, functions, and cycles. Avoid it for anything beyond plain data.


### Reference equality


The `===` operator on objects compares references, not contents.


```
console.log({} === {});           // false (two different objects)
console.log([] === []);           // false
const obj = {};
console.log(obj === obj);         // true (same reference)
```


If you want "do these two objects have the same contents," you have to write that yourself or use a deep-equality library. There is no built-in `Object.equals`.


Marcus at Verdant has hit this every year of his career. New engineers write code like `if (state.previous === state.current)` expecting structural comparison, get reference comparison, and spend half a day debugging. The fix is usually to store a structural identifier (a version number, a hash) and compare those, or to use immutable data structures (Immer, Immutable.js) where reference equality and structural equality coincide for unchanged data. We will see this pattern again in Chapter 25 when we talk about React's reconciliation.


## 2.7 The Three Things You Need to Hold in Your Head


If you remember nothing else from this chapter, remember these three sentences:


1. **JavaScript objects are bags of key-value pairs**, with a hidden link to another object called the prototype. Arrays and functions are bags too, with specialized syntax. Property lookup walks the prototype chain until it finds a match or hits `null`.


2. **Functions are values.** They can be assigned, passed, returned, stored. The `new` keyword is a four-step recipe over a function. The `class` keyword is sugar that compiles to the same recipe.


3. **Objects are passed by reference; primitives are passed by value.** Mutating an object through one reference is visible through every other reference. Equality comparison on objects compares references, not contents.


Every other behavior in JavaScript flows from these three. The `this` keyword, hoisting, closures, the event loop, async I/O, even TypeScript's type system, all build on this foundation. We will spend Chapter 3 on values and equality, Chapter 4 on scope and closures, and we will return to the object model whenever we need to.


### AI Collaboration Sidebar: Artifact-Dissection


Marcus asked Claude to "implement a Point class with x, y, and a distance method." Claude returned this:


```
class Point {
  private _x: number;
  private _y: number;

  constructor(x: number, y: number) {
    this._x = x;
    this._y = y;
  }

  get x(): number { return this._x; }
  set x(value: number) { this._x = value; }
  get y(): number { return this._y; }
  set y(value: number) { this._y = value; }

  distance(): number {
    return Math.sqrt(this._x ** 2 + this._y ** 2);
  }
}
```


Marcus stared at it. Then he flagged it as Thread C lie #4 (over-engineered abstractions).


What's wrong: the LLM has used TypeScript's `private` keyword and getter/setter accessors to wrap two primitive fields that have no invariants and no transformation logic. The getters and setters are trivial: they just read and write the underlying values. The `_x` / `_y` naming convention is a layer of indirection that buys nothing. In production TypeScript, you would write:


```
class Point {
  constructor(public x: number, public y: number) {}

  distance(): number {
    return Math.sqrt(this.x ** 2 + this.y ** 2);
  }
}
```


The `public` parameter properties declare and assign the fields in one shot. There are no accessors because there is nothing to accessor-ify; the fields are plain numeric values.


Why did the LLM over-engineer? Because its training data has a lot of Java-style and "best-practices" tutorials that say "always use getters and setters for class fields." That advice is right in languages where direct field access is not refactorable to an accessor (Java before records, C++ before structured bindings). In TypeScript, you can convert a field to a getter later without breaking callers, so adding accessors preemptively is over-engineering. The book's review checklist (Ch 29) flags this pattern explicitly: "trivial accessors over plain fields = lie #4."


The lesson generalizes. LLMs tend to add ceremony when the prompt is open-ended. Tight prompts ("use parameter properties; do not add accessors unless there is logic in them") produce tighter code. Or just do the trimming in review, which is faster than fighting the prompt.


## 2.8 Priya's Worker Code Begins to Make Sense


A week after the conversation we opened the chapter with, Priya re-read the Cloudflare Workers code at Lumen Edge. The class `InferenceProxy` declared `constructor(env: Env)`. The `env` parameter was assigned to `this.env` inside the constructor. There were a handful of methods, each of which accessed `this.env` to read configuration bindings and `this` to access sibling methods.


She now saw what was happening. `InferenceProxy` was a function (with `class`-syntactic-sugar). `new InferenceProxy(env)` ran the four-step recipe: created a fresh object, set its prototype to `InferenceProxy.prototype`, called the constructor with `this` bound to the new object, returned that object. The methods on `InferenceProxy.prototype` could find `this.env` by walking the prototype chain. The whole thing was object-and-prototype machinery, just dressed in `class` syntax.


Why does Lumen Edge use a `class` here instead of, say, a factory function or a plain module? The answer was history: the codebase predates 2024 and was written in an era when classes were the idiomatic choice for Workers' Durable Objects pattern. Cloudflare's own Durable Objects API requires classes (we'll cover this in Chapter 17): a Durable Object is *implemented as* a class whose constructor receives a state binding, and Cloudflare's runtime creates instances on demand. So the codebase has a class because Durable Objects require it, and the non-Durable-Object code adopted the same pattern for consistency.


Now Priya could read the code, in the literal sense of looking at the source and predicting what the runtime would do. She could not yet *understand* every method (Durable Objects, WebSocket hibernation, AsyncLocalStorage were still to come) but the *shape* of the code, the class machinery, was no longer mysterious. That is what Chapter 2 is for: removing the structural mystery so the semantic content has room to land.


## 2.9 Helena's PR Review: Don't Reach Into Prototypes


Helena Kowalski reviews dozens of PRs to Crucible every quarter. She has seen the same anti-pattern enough times to write a stock comment:


> "Don't reach into prototypes from application code. If you find yourself writing `MyClass.prototype.someMethod = ...` in 2026, you are probably trying to do something a `class` declaration would do more cleanly. The only good reasons to touch prototypes directly are: (a) you are writing a polyfill (adding methods to built-in `Array.prototype` etc., which is its own can of worms, see TC39's complicated history with `Array.prototype.flatten`); (b) you are writing a library that needs to wrap an existing class's methods (and `Proxy` is usually better for that); (c) you are writing tests that need to spy on methods. For everything else, write a class."


The PR she was reviewing had this code:


```
function MyValidator() { /* ... */ }
MyValidator.prototype.validate = function(value) { /* ... */ };
MyValidator.prototype.toString = function() { /* ... */ };
```


It worked. But the contributor was using ES5-style constructor functions in a TypeScript-ish codebase from 2026, for no reason except that they had learned JavaScript that way. Helena suggested converting to a `class`. The diff shrank by twenty lines. TypeScript inference improved. Future contributors would not have to reverse-engineer what `MyValidator` was supposed to be.


The lesson: the ES5-prototype style and the ES6-class style are equivalent at the runtime level, but the class style is the idiomatic 2026 surface. When you are reading old code, you need to recognize the ES5 patterns. When you are writing new code, you should use classes (or, more often, plain functions and object literals; not every JavaScript file needs a class). The runtime does not care; the next person to read your code does.


## 2.X Exercises


### Concept Check


**Q1.** Write code that creates an object `cat` with property `name: 'Whiskers'`, and confirm three things: (a) `cat.toString` exists despite never being defined on `cat`, (b) `cat.toString === Object.prototype.toString` is true, (c) `Object.getPrototypeOf(cat) === Object.prototype` is true. Explain in two sentences what is happening.


Hint
You don't need to define anything special. The object literal `{...}` automatically gets `Object.prototype` as its prototype.


**Answer:**


```
const cat = { name: 'Whiskers' };
console.log(typeof cat.toString);                            // 'function'
console.log(cat.toString === Object.prototype.toString);     // true
console.log(Object.getPrototypeOf(cat) === Object.prototype);// true
```


What is happening: when you write the literal `{ name: 'Whiskers' }`, JavaScript creates an object whose `[[Prototype]]` is `Object.prototype`. The `toString` method lives on `Object.prototype`. When you read `cat.toString`, JavaScript finds the property by walking from `cat` (no `toString` defined there) up to its prototype (`Object.prototype`, where `toString` is defined). The reference returned is the same function as `Object.prototype.toString`, because that *is* where it lives.


**Q2.** A teammate writes `class Empty {}` and asks: "How many of my own properties does an instance of `Empty` have?" Answer with code that demonstrates.


Hint
`Object.keys` returns own enumerable property keys. `Object.getOwnPropertyNames` returns all own property keys.


**Answer:**


```
class Empty {}
const e = new Empty();
console.log(Object.keys(e));                  // []
console.log(Object.getOwnPropertyNames(e));   // []
```


Zero own properties. The instance is an "empty" object whose only relationship to `Empty` is through its prototype chain: `e`'s `[[Prototype]]` is `Empty.prototype`. The class declaration defined `constructor` on `Empty.prototype`, but that lives on the prototype, not on the instance. If you want instance properties, you must assign them (typically in the constructor or as class fields).


**Q3.** Given `class Animal { speak() { return 'sound'; } }` and `class Dog extends Animal { bark() { return 'woof'; } }`, draw the prototype chain of `new Dog()` all the way to `null`. How many objects long is the chain?


Hint
Each class's `prototype` is its own object. Each `extends` link connects two prototype objects. `Object.prototype` is always near the top, with `null` as the terminator.


**Answer:**


The chain is: `(instance)` → `Dog.prototype` → `Animal.prototype` → `Object.prototype` → `null`.


Four objects in the chain, plus the `null` terminator. When you call `(new Dog()).speak()`, lookup walks the chain: not on the instance, not on `Dog.prototype` (no `speak` defined), found on `Animal.prototype`. When you call `(new Dog()).toString()`, lookup walks all the way to `Object.prototype` before finding `toString`. This is the basis of JavaScript inheritance: deeper subclasses extend the chain further; lookup always proceeds upward.


**Q4.** Why does this code log `5` and not `3`?


```
function update(obj) {
  obj.value = 5;
}

const x = { value: 3 };
update(x);
console.log(x.value);
```


Hint
Are `obj` (inside `update`) and `x` (outside) the same reference or two copies?


**Answer:** Objects in JavaScript are passed by reference. When `update(x)` is called, the parameter `obj` and the variable `x` are two names for the same object. Mutating through `obj` (`obj.value = 5`) modifies the underlying object. After the call, reading `x.value` sees the updated value, because `x` and the object that `obj` referred to are the same object.


If you wanted `x` to be unchanged, you would need either (a) to make `update` return a new object instead of mutating, or (b) to clone the object before passing: `update({ ...x })`.


**Q5.** What does this code log, and why?


```
class Counter {
  count = 0;
}
const a = new Counter();
const b = new Counter();
a.count = 5;
console.log(b.count);
console.log(Counter.prototype.count);
```


Hint
Class fields (`count = 0`) initialize per-instance, not on the prototype.


**Answer:**


Logs `0` and then `undefined`.


Class fields declared as `count = 0` are initialized on each instance during construction, not on the prototype. So `a` and `b` each get their own `count` property, initialized to `0`. Assigning `a.count = 5` modifies `a`'s own property, not `b`'s. `b.count` is still `0`. `Counter.prototype.count` is `undefined` because the field declaration did not put anything on the prototype; only methods declared in the class body live on the prototype.


This is different from the older ES5 pattern of `Counter.prototype.count = 0`, which *would* share the property on the prototype, leading to potential confusion. Class fields fixed this footgun.


**Q6.** Predict the output of this code and explain in two sentences.


```
const arr1 = [1, 2, 3];
const arr2 = arr1;
arr2.push(4);
console.log(arr1);
console.log(arr1 === arr2);

const arr3 = [...arr1];
arr3.push(5);
console.log(arr1);
console.log(arr3);
```


Hint
What does `[...arr1]` produce, and how does it differ from `arr2 = arr1`?


**Answer:**


```
[1, 2, 3, 4]
true
[1, 2, 3, 4]
[1, 2, 3, 4, 5]
```


The first part: `arr2 = arr1` copies the reference. `arr1` and `arr2` are the same array. `arr2.push(4)` mutates that array, so `arr1` shows the new element, and `arr1 === arr2` is true (same reference).


The second part: `[...arr1]` spreads `arr1`'s elements into a new array. `arr3` is a different array from `arr1`. Pushing to `arr3` does not affect `arr1`. Note this is a *shallow* copy: if `arr1` contained nested objects, those objects would still be shared. For deep copy, use `structuredClone`.


### Application Problems


**Q1.** Write a function `cloneWithPrototype(obj)` that returns a new object with the same own properties as `obj` and the same prototype as `obj`. Test it on an instance of a class and verify the result still has access to the class's methods.


**AI-collaboration sub-question:** If you asked an LLM for this, what is the risk that it returns code using `JSON.parse(JSON.stringify(obj))`? Why would that be wrong here?


Hint
You need `Object.create(Object.getPrototypeOf(obj))` plus copying own properties.


**Answer:**


```
function cloneWithPrototype(obj) {
  const proto = Object.getPrototypeOf(obj);
  const copy = Object.create(proto);
  Object.assign(copy, obj);
  return copy;
}

class Greeter {
  greet() { return `Hi, ${this.name}`; }
}
const g = new Greeter();
g.name = 'Helena';

const g2 = cloneWithPrototype(g);
console.log(g2.name);             // 'Helena'
console.log(g2.greet());          // 'Hi, Helena'
console.log(g2 instanceof Greeter);// true
console.log(g === g2);            // false
```


The clone preserves both the own properties (via `Object.assign`) and the prototype link (via `Object.create(proto)`). Because the prototype is preserved, `instanceof` still returns `true`, and method calls like `g2.greet()` still work.


For the AI-collaboration sub-question: `JSON.parse(JSON.stringify(obj))` would destroy the prototype link. The result would be a plain `Object`, not a `Greeter` instance. `instanceof` would return `false`. Methods like `greet` would no longer be reachable through the prototype chain. The LLM might suggest the JSON trick because it is a common deep-clone idiom in casual JavaScript writing, but it does not preserve the object's *class* (its prototype), which is the requirement here. Always look at what the clone is for; deep-clone-for-plain-data and clone-preserving-prototype are different operations.


**Q2.** Refactor this ES5-style code into modern class syntax. Verify that an instance of the refactored class behaves identically to an instance of the original.


```
function Rectangle(width, height) {
  this.width = width;
  this.height = height;
}
Rectangle.prototype.area = function() {
  return this.width * this.height;
};
Rectangle.prototype.perimeter = function() {
  return 2 * (this.width + this.height);
};

function Square(side) {
  Rectangle.call(this, side, side);
}
Square.prototype = Object.create(Rectangle.prototype);
Square.prototype.constructor = Square;
```


**AI-collaboration sub-question:** If you described "refactor ES5 constructors to ES6 classes" to an LLM, you might get a result that uses `class extends` correctly but loses the `prototype.constructor` reset (`Square.prototype.constructor = Square`). Is that loss a problem? Why or why not?


Hint
`class Square extends Rectangle` handles inheritance. The constructor reset is automatic with class syntax. Look up what `super(side, side)` does in the subclass constructor.


**Answer:**


```
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
  perimeter() {
    return 2 * (this.width + this.height);
  }
}

class Square extends Rectangle {
  constructor(side) {
    super(side, side);
  }
}
```


A `class` declaration automatically sets up `Square.prototype.constructor === Square` for you (this is the default behavior of `class` syntax), so the manual reset in the ES5 version is no longer needed. `super(side, side)` does the equivalent of `Rectangle.call(this, side, side)`, plus handles a subtlety around the `new.target` parent-class detection.


Behavior verification:


```
const s = new Square(5);
console.log(s.width);          // 5
console.log(s.area());         // 25
console.log(s.perimeter());    // 20
console.log(s instanceof Square);    // true
console.log(s instanceof Rectangle); // true
```


For the AI-collaboration sub-question: the loss is not a problem when you are using `class` syntax, because `class` does the reset automatically. The `prototype.constructor` reset in the ES5 version exists because `Square.prototype = Object.create(Rectangle.prototype)` overwrote the default `constructor` property that the function declaration had created on `Square.prototype`. With `class extends`, the syntax-level handling takes care of this for you. The LLM "omitting" the reset is in fact correct, because the reset is no longer something you can omit (it is implicit in the syntax). This is a small example of why understanding the underlying model (the prototype chain) is more useful than memorizing checklists: once you see what `prototype.constructor` does, you see why the modern syntax does not need to mention it.


**Q3.** Write a function `safeAssign(target, source)` that copies properties from `source` to `target`, but ignores any property whose value is `undefined`. Use it to merge default settings with user-provided settings, where `undefined` means "use default."


**AI-collaboration sub-question:** If you ask an LLM to "merge two configuration objects with defaults," you may get code using `{ ...defaults, ...userSettings }`. Does that handle the `undefined` case correctly? If not, when does the difference matter?


Hint
`{ ...defaults, ...userSettings }` includes properties whose values are `undefined`, which can shadow defaults. Iterate explicitly.


**Answer:**


```
function safeAssign(target, source) {
  for (const key of Object.keys(source)) {
    if (source[key] !== undefined) {
      target[key] = source[key];
    }
  }
  return target;
}

const defaults = { port: 3000, host: 'localhost', tls: true };
const userSettings = { port: 8080, host: undefined };

const merged = safeAssign({ ...defaults }, userSettings);
console.log(merged); // { port: 8080, host: 'localhost', tls: true }
```


`host` was explicitly `undefined` in `userSettings`, which we treat as "don't override the default." So `merged.host` is `'localhost'`.


For the AI-collaboration sub-question: `{ ...defaults, ...userSettings }` does *not* handle this correctly. The spread operator copies the property whether its value is `undefined` or not. Result: `merged.host` would be `undefined`, shadowing the default. The difference matters whenever you have a configuration object where `undefined` should mean "fall back to default." Many real-world configuration libraries hit this. The fix in production code is usually either to use a library like Lodash's `_.merge` (which has its own subtle behaviors), to use `Object.fromEntries(Object.entries(obj).filter(([_, v]) => v !== undefined))`, or to write a small explicit merger like the one above. AI-generated config-merging code is a Thread C lie #4 magnet: it tends to over-engineer with `lodash.deepMerge` when a five-line function suffices.


**Q4.** Implement a class `EventEmitter` (a simplified version of Node's `events` module). It should support `on(event, listener)`, `off(event, listener)`, and `emit(event, ...args)`. Write a test that confirms multiple listeners on the same event are all called, in order.


**AI-collaboration sub-question:** If the LLM uses `Map&#x3C;string, Function[]>` for the internal listener storage but forgets to handle the case where `off` is called for an event that has never had a listener registered, what error will you see at runtime?


Hint
Internally, store listeners as an array per event name. `on` pushes; `off` filters; `emit` iterates.


**Answer:**


```
class EventEmitter {
  private listeners = new Map&#x3C;string, Array&#x3C;(...args: unknown[]) => void>>();

  on(event: string, listener: (...args: unknown[]) => void): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(listener);
  }

  off(event: string, listener: (...args: unknown[]) => void): void {
    const arr = this.listeners.get(event);
    if (!arr) return;
    const index = arr.indexOf(listener);
    if (index !== -1) arr.splice(index, 1);
  }

  emit(event: string, ...args: unknown[]): void {
    const arr = this.listeners.get(event);
    if (!arr) return;
    for (const listener of arr.slice()) {
      listener(...args);
    }
  }
}

// Test
const ee = new EventEmitter();
const calls: string[] = [];
ee.on('greet', (name) => calls.push(`first: ${name}`));
ee.on('greet', (name) => calls.push(`second: ${name}`));
ee.emit('greet', 'Priya');
console.log(calls); // ['first: Priya', 'second: Priya']
```


The `arr.slice()` inside `emit` is intentional: it iterates over a snapshot of the listener array, so if a listener calls `off` during dispatch, the iteration doesn't skip a slot.


For the AI-collaboration sub-question: if `off` is called for an event that was never registered, `this.listeners.get(event)` returns `undefined`. Calling `.indexOf(listener)` on `undefined` throws `TypeError: Cannot read properties of undefined (reading 'indexOf')`. The fix shown above is the early `if (!arr) return;` guard. AI-generated EventEmitter implementations often miss this guard because the "happy path" is what is most prominently shown in tutorials. Always test the empty-state and the "removing what is not there" cases for collection-like APIs. This is the Thread C lie #3 family (async/Promise confusion's nearest cousin: async/collection edge cases).


### Think Deeper


**Q1.** JavaScript's `class` syntax was added in ES6. Some critics at the time argued it was a mistake — that it would mislead new programmers into thinking JavaScript has classes when it really has prototypes. Other defenders argued that the syntax made common patterns more readable without changing the underlying model. Looking at JavaScript ten years after ES6 shipped, which side was right? Argue with evidence.


**Discussion:** The critics had a real point: programmers who learn JavaScript through `class` syntax often do not understand prototypes. They assume `class Foo` declares a type in the way Java or C# does, and are surprised by reflective operations (changing prototypes at runtime, mixing classes with object literals, etc.) that violate that mental model.


The defenders had a stronger point in practice: most application code does not need to reach into prototypes. The 90% of code that just creates instances and calls methods works fine with the simpler "JavaScript has classes" mental model. Library code, framework code, and edge cases (TypeScript declaration files, runtime metaprogramming, Proxy interception) still need the prototype model, but that is a smaller surface that fewer programmers touch.


Ten years on (writing in 2026), classes are the dominant syntax. The TC39 process added class fields, private methods, and static initialization blocks, all of which assume the class-centric mental model. TypeScript leans into `class` heavily. The criticism that "classes mislead" turned out to be partly true (yes, programmers are mistaken about prototypes), but the misleading does not seem to cause that much practical damage in production code, because the situations where it matters are rare.


The more accurate critique, in retrospect, is that `class` made the language harder to learn at the *bottom*. A beginner now needs to learn class syntax, prototype mechanics (eventually), the difference between the two, and the specific subtleties (when `class` is non-hoisted, when private fields differ from "_underscore" conventions). Eight years ago they could have learned only one mental model. But practical languages always pay this cost. Python has classes, metaclasses, abstract base classes, protocols, and dataclasses, all overlapping; nobody seriously argues Python should remove metaclasses.


The thoughtful position: `class` was the right addition, the criticism was partially justified, and the correct response is to teach the prototype model after the class model (which is the order this chapter took). The book's view, expressed across this chapter and the next, is that you can be a working JavaScript engineer with class-only mental model 95% of the time, and you only need the prototype model when something surprising happens. The other 5% is what this chapter is for.


**Q2.** Inheritance via `extends` is the way JavaScript expresses "this thing is a kind of that thing." Composition (an object containing other objects as fields) is an alternative. When is inheritance the right choice? When is composition? Give a real example of each.


**Discussion:** Inheritance is the right choice when the subclass really *is* a specialization of the superclass, and when the parent's methods and properties should be unconditionally available on the child. Example: in a Cloudflare Workers codebase, a `DurableObject` subclass extends Cloudflare's `DurableObject` base class because the framework requires it; the framework's lifecycle methods (`fetch`, `alarm`, `webSocketMessage`) are inherited and overridden. The inheritance is enforced by the platform; you cannot opt out.


Composition is the right choice when "X has a Y" is a more accurate description than "X is a Y." Example: a request handler that needs a database connection. You could imagine `class RequestHandler extends DatabaseConnection { ... }`, but that is wrong: a request handler is not a kind of database connection. The right shape is `class RequestHandler { constructor(public db: DatabaseConnection) { ... } }`. Now the handler has a database connection; it does not pretend to be one. Multiple things can have a database connection without inheriting from one base.


The 2026 JavaScript community has leaned heavily on composition over inheritance, partly because TypeScript's structural type system rewards composition (types compose into bigger types easily) and partly because deep inheritance hierarchies cause maintenance pain (changes to base classes break far-away subclasses; understanding behavior requires walking the chain). The book's recommendation: default to composition; reach for inheritance when the framework requires it (Durable Objects, React class components if you still use them, Web Components) or when the "is-a" relationship is genuinely natural and unlikely to change.


This rule has a corollary that LLMs often get wrong (Thread C lie #4): when you ask an LLM to "model a hierarchy," it tends to produce inheritance even when composition would be cleaner. Always ask whether the relationship is really "is-a" or really "has-a."


**Q3.** Private fields (`#secret`) were added in ES2022. Some argued they should be part of the language; others argued that `_underscore` conventions and TypeScript's `private` keyword were sufficient. Argue for "JavaScript private fields were necessary." Then argue "they were unnecessary." Which side better reflects how the feature is actually used in 2026?


**Discussion:** "Necessary": before private fields, there was no way to enforce encapsulation at the *runtime* level. TypeScript's `private` was compile-time only; once compiled to JavaScript, the field was accessible to anyone who looked. The `_underscore` convention was social, not enforced. For libraries shipping to many users, this meant that any "private" field could become a de facto public API, because some user would reach in, depend on it, and then complain when the library author changed it. Private fields (`#secret`) close this hole. They are stored in a hidden slot, inaccessible from outside the class body, even via `Object.keys`, `Reflect.get`, or `Object.getOwnPropertyNames`. Helena strongly defended this when Crucible adopted private fields in 2023.


"Unnecessary": most JavaScript code is application code, not library code. Application code does not have the public-API problem; it has one repo, one team, conventions are sufficient. The added complexity of private fields (a separate syntax, weird interactions with `Proxy`, the need to remember which methods need `#` and which don't) is overhead for the 95% of code where strict encapsulation is not the bottleneck. TypeScript's `private` did the job for those cases.


Both arguments are right for their context. In 2026, you see private fields heavily used in library code (Zod, Drizzle, Hono internals), used moderately in application classes that have genuine invariants to protect, and avoided in casual data-holding classes. The feature is settling into a healthy niche. The original critics were right that private fields would not become universal, but the supporters were right that for the cases where they matter (library code, security-sensitive code), they were necessary.


The pragmatic 2026 stance: reach for private fields when you are designing a class with internal state that must not leak, or when you are writing library code with a public API. For internal application classes, plain fields are usually fine; tests are easier when fields are accessible.


## Chapter Summary


JavaScript's object model is built on three primitives: objects are bags of key-value pairs, functions are values (including being objects themselves), and the prototype chain is the mechanism for inheritance. Property lookup walks the chain from the object up through `[[Prototype]]` links until it finds a match or hits `null`. Arrays, functions, dates, regular expressions, promises, all built-in "types," are objects with specialized syntax and methods on dedicated prototype objects.


The `class` keyword introduced in ES6 is syntactic sugar over the constructor-function-plus-prototype pattern that existed since 1995. `new ClassName(args)` runs a four-step recipe: create a fresh object, set its prototype, call the constructor with `this` bound to it, return the object. This is exactly what `new` did with ES5-style constructor functions. Modern features (class fields, static fields, private fields with `#`, `extends`, `super`) are layered on top of this primitive model.


Objects are passed by reference; primitives are passed by value. The `===` operator on objects compares references. Mutating an object through one reference is visible through every other reference. `structuredClone` is the 2026 way to deep-clone; `{ ...obj }` is shallow. Reference equality (`obj1 === obj2`) and structural equality (same contents) are different operations, and JavaScript only provides the first natively.


Priya's Cloudflare Workers code now reads as ordinary object-and-prototype machinery dressed in `class` syntax. The book's recommendation for new code: use classes when you have many instances sharing methods or framework-required inheritance; use object literals and factory functions when you do not. Composition is usually clearer than inheritance, and TypeScript's structural type system rewards composition heavily.


Chapter 3 takes us into values, coercion, and equality, the rules that govern when `0 == "0"` is true and `0 === "0"` is false, why `==` is dangerous in some places and useful in others, and what the new Temporal API means for date and time handling. Chapter 4 follows with scope, hoisting, `this`, and closures, the runtime-execution layer that sits underneath the object model. Together those four chapters complete the JavaScript foundation that Part II's TypeScript discussion will build on.

© Socratopia — socratopia.app← PreviousWhy JavaScript Won the Web (and What That Costs)Next →Values, Coercion, and Equality•*Hold prototypes, references, and class-as-sugar in your head together, and Chapter 3's coercion and equality rules suddenly read like rules instead of folklore — the loose-equality jokes stop being jokes once you can predict the outcome line by line; ready to keep going?

Download FreeSocratopia · No reading required · No language barrier