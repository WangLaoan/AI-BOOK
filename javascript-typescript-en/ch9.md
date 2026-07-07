# Chapter 9: TypeScript in Practice


When Marcus completed the Verdant TypeScript migration in March 2022, he wrote a one-page document titled "Verdant TS Configuration: Decisions and Rationale." The document is now in its eighth revision and serves as the canonical reference for every TypeScript project at the company. The original 2022 version had 11 flags. The 2026 version has 16. Each addition was the result of a specific bug class that the team wanted to prevent.


The thing nobody tells you about `tsconfig.json` is that the file you check in is a fossil record. Every flag was added on a specific Tuesday because something blew up the previous Monday. Marcus's eighth revision is not eight people sitting in a room agreeing on a stylish minimal config; it is eight years of production incidents pickled into JSON. When you read someone else's `tsconfig`, you are reading their scar tissue. When you write your own, you are either inheriting somebody else's scars (fine, that is what "canonical configs" are for) or you are committing to growing your own (slower, but the lesson sticks). The canonical config in this chapter is Marcus's scars, generalized so you do not have to bleed for the same lessons.


This chapter is that document, generalized. We will walk through the modern `tsconfig.json` flag by flag, explain what each catches, and produce a configuration you can use as a starting point for any new TypeScript project. We will also cover the practical disciplines: the `@ts-expect-error` comment, the migration playbook for JS-to-TS, the `tsgo` adoption decision, and the `any` vs `unknown` discipline.


This is **binding workflow #1** of the book: a real `tsconfig.json` with all the modern flags and comments explaining each. The chapter is the story of how it was earned; the JSON in §9.1 is the artifact. If you only ever copy the artifact, you will get most of the value. If you read the story, you will know which flags to relax when your situation diverges from Marcus's.


## 9.1 The 2026 Canonical `tsconfig.json`


```
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "moduleDetection": "force",
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "jsx": "preserve",
    "outDir": "./dist",
    "rootDir": "./src",
    "esModuleInterop": true,
    "skipLibCheck": true,

    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "noPropertyAccessFromIndexSignature": true,
    "exactOptionalPropertyTypes": true,

    "verbatimModuleSyntax": true,
    "isolatedModules": true,

    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,

    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "inlineSources": true,

    "incremental": true,
    "tsBuildInfoFile": "./.tsbuildinfo"
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```


Let us walk through these, grouping by purpose.


### Output and Target


- **`target: "ES2022"`**: Emit ES2022-compatible JavaScript. By 2026, every supported Node, Bun, Deno, and modern browser supports ES2022 (classes, async/await, optional chaining, nullish coalescing, top-level await, etc.). Lower targets are only needed if you ship to legacy browsers, which is rare in 2026 except for specific consumer-facing sites.


- **`module: "ESNext"`**: Use the latest module syntax. Combined with `verbatimModuleSyntax`, this preserves your imports and exports as you wrote them.


- **`moduleResolution: "bundler"`**: Use the modern bundler resolution algorithm (matches Vite, esbuild, Bun, Webpack 5+, modern tsx). This is the right choice for most application code in 2026. For pure-Node code with no bundler, use `"nodenext"` (preferred for new projects) or `"node16"` (legacy compat) instead.


- **`moduleDetection: "force"`**: Treat every file as a module (even if it has no `import` or `export`). This makes the file's variables and types file-scoped rather than global, eliminating a class of accidental-global bugs.


- **`lib: ["ES2023", "DOM", "DOM.Iterable"]`**: Which built-in types to include. `ES2023` gives you `Array.prototype.findLast`, `Array.prototype.toSorted`, `Array.prototype.with`, and the rest of the 2023 mutators-by-copy family; using `ES2023` here rather than matching `target: "ES2022"` is intentional — `target` controls *downleveling* (the syntax TSC emits), while `lib` controls *which types* are available at type-check time. Modern runtimes (Node 20+, Bun, Deno, all 2024+ browsers) have the ES2023 methods even when you emit ES2022 syntax. `DOM` is for browser globals (`document`, `window`, etc.). `DOM.Iterable` adds the `NodeList`/`HTMLCollection` iterator types — without it, `for (const el of document.querySelectorAll(...))` is a type error. Drop both `DOM` entries for Node-only or Workers-only code; for Workers, use `lib: ["ES2023", "WebWorker"]`.


- **`jsx: "preserve"`**: Leave JSX as-is for a bundler (like Vite) to handle. Use `"react-jsx"` for projects without a bundler that need TSC to emit React.


### Strictness Flags


This is the heart of the configuration. Each flag catches a specific class of bug.


- **`strict: true`**: Enables a bundle of strictness checks: `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`, `useUnknownInCatchVariables`, `alwaysStrict`. This is the most important flag. New projects should always have it on.


- **`noUncheckedIndexedAccess: true`**: Indexed access (`arr[i]` or `obj[key]`) returns `T | undefined` instead of `T`. Catches out-of-bounds reads and missing-key reads. Adopted by Verdant in 2024 after a Sentry-reported bug that would have been caught with this flag.


- **`noImplicitOverride: true`**: Requires the `override` keyword when overriding a method from a parent class. Prevents accidental overrides (e.g., adding a method that happens to share a name with a parent's method).


- **`noImplicitReturns: true`**: A function with a return type other than `void` must explicitly return on every code path. Catches "forgot to return in this branch" bugs.


- **`noFallthroughCasesInSwitch: true`**: A `case` in a switch must end with `break`, `return`, `throw`, or another control-flow exit. Catches accidental fall-through (a common C-style mistake).


- **`noPropertyAccessFromIndexSignature: true`**: If a type has an index signature (`[key: string]: number`), you must use `obj['key']` rather than `obj.key`. The distinction makes it visible at the call site that the key was dynamic.


- **`exactOptionalPropertyTypes: true`**: An optional property's type does not implicitly include `undefined`. So `{ x?: number }` allows `{}` or `{ x: 5 }`, but not `{ x: undefined }`. Forces precision: optional means "may not be present," not "may be present with undefined." This flag has occasional friction; some teams skip it.


### Module Output


- **`verbatimModuleSyntax: true`**: Preserve imports/exports exactly as written. If you write `import { type Foo } from 'bar'`, that's a type import; if you write `import { Foo }`, it's a value import. Prevents some import-elision surprises and is the modern recommendation.


- **`isolatedModules: true`**: Ensures each file can be compiled standalone (no cross-file type information leaking into emission). Required for bundlers and `esbuild`-based transpilation. Most tooling assumes this is on.


### Sundry Conveniences


- **`esModuleInterop: true`**: Allows `import x from 'foo'` for CommonJS modules that use `module.exports = ...`. Almost always on in modern code.


- **`skipLibCheck: true`**: Skip type-checking declaration files (`.d.ts`) in `node_modules`. Saves significant compile time; library types should be checked by their authors, not every consumer.


- **`resolveJsonModule: true`**: Allows `import config from './config.json'`. The JSON is typed based on its contents.


- **`forceConsistentCasingInFileNames: true`**: Prevents bugs where `./Foo.ts` and `./foo.ts` are treated as different files on case-sensitive filesystems but the same on case-insensitive ones.


### Output and Build


- **`outDir`, `rootDir`**: Where to emit and where source lives. Standard layout.


- **`declaration: true`**: Emit `.d.ts` declaration files alongside `.js`. Required if you publish a library.


- **`declarationMap: true`**: Emit `.d.ts.map` files so editors can jump from declarations back to source.


- **`sourceMap: true`**: Emit `.js.map` for debugging. Always on in 2026 (the cost is trivial, the benefit is large).


- **`incremental: true`**: Cache type-checking info across runs. Makes `tsc` faster on subsequent runs.


### What's Not Here


- **`allowJs: true`**: Use only during JS-to-TS migration. Once the migration is done, remove it.


- **`checkJs: true`**: Combined with `// @ts-check` in JS files, this enables type checking for JS. Used in JSDoc-typed JS projects (Chapter 10).


- **`paths`**: Path aliases for imports (`import { foo } from '@/utils'`). Useful in monorepos and large codebases; leave off for simple projects.


- **`baseUrl`**: Combined with `paths`, the base for relative module resolution. Often set to `"."`.


- **`experimentalDecorators`**: For old TC39 decorator syntax. Use this only if your framework requires it (older NestJS, MikroORM). For new code, use the official ES2025 decorator syntax which works without this flag.


### Definition: Compiler flag (TypeScript)


A `compilerOptions` entry in `tsconfig.json` that controls a specific behavior of the TypeScript compiler — what JavaScript syntax to emit (`target`, `module`), where to look for files (`moduleResolution`, `paths`), which type errors to surface (`strict`, `noUncheckedIndexedAccess`), and which build artifacts to produce (`declaration`, `sourceMap`).


In plain terms: flags are switches. Each one turns on a check, a behavior, or an output. The canonical config flips ~16 of them; the full TypeScript reference lists close to 100.


### Common Misconception


"More flags means stricter, and stricter is always better." Wrong. Some flags are mutually exclusive (`strict` already includes `noImplicitAny`, so setting both is noise). Some flags are appropriate only for specific environments (`isolatedModules` is for bundler-based builds; on a pure-`tsc` build with no bundler, it adds friction without benefit). And some flags (`exactOptionalPropertyTypes`, `noPropertyAccessFromIndexSignature`) catch real bugs but also produce churn on existing code. "Strictness" is a curve with diminishing returns; the canonical config sits near the elbow, not at the maximum.


### Definition: `lib` vs `target`


`target` controls *syntax downleveling*: what JavaScript version the compiler emits. Setting `target: "ES2020"` means the compiler will rewrite `??` (nullish coalescing) and `?.` (optional chaining) using older equivalents. `lib` controls *type-checking surface*: which built-in types and globals are visible to the type checker. They are independent: you can target ES2022 syntax (downleveling newer features) while typing against an ES2023 standard library (using `findLast`).


In plain terms: `target` is "what JS will I emit?" `lib` is "what JS APIs do I assume exist at runtime?"


### Common Misconception


"`target` and `lib` should always match." Not in 2026. Modern runtimes (Node 20+, every evergreen browser, Bun, Deno) have the ES2023 standard library even when you emit ES2022 syntax. Setting `lib: ["ES2023", "DOM", "DOM.Iterable"]` with `target: "ES2022"` is the canonical choice: you get type-checked access to `toSorted`, `findLast`, etc. without forcing emitted code to use features your bundler downstream might not expect.


### Historical Sidebar: The tsconfig Flag-Accretion Problem


TypeScript shipped in 2012 with a handful of compiler options. By 2026 there are roughly 100. The growth tells a small story about how language ecosystems accumulate complexity.


The first wave (2012-2015) added the basics: `target`, `module`, `outDir`, `noImplicitAny`, `sourceMap`. These were obvious — every compiler-shaped tool needs them.


The second wave (2016-2018) added the strictness suite. `strictNullChecks` (2016, TS 2.0) was the big one — making `null` and `undefined` distinct types changed how you wrote TypeScript. `strict: true` arrived in 2017 (TS 2.3) as an umbrella flag, bundling `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, `strictPropertyInitialization`, `strictBindCallApply`, `useUnknownInCatchVariables`, and `alwaysStrict`. The TypeScript team said the strict umbrella was "complete by 2020"; in practice they have continued to add flags inside it, but the philosophy held: opt-in to all current and future strictness with one switch.


The third wave (2019-2023) was the module-system mess. ESM-vs-CJS interop in Node, the rise of bundlers with their own resolution rules, the `package.json` `exports` field — every change in the JavaScript module landscape spawned a new flag. `moduleResolution: "node16"` (2022), then `"nodenext"`, then `"bundler"` (2023). `isolatedModules` (originally 2018, gained importance with esbuild and Vite). `verbatimModuleSyntax` (TS 5.0, March 2023) replaced the older `importsNotUsedAsValues` and `preserveValueImports` with a single coherent rule.


The fourth wave (2024-2026) is consolidation and post-hoc tightening. `extends` gained array form in TS 5.0 (March 2023) so projects can compose multiple base configs. `verbatimModuleSyntax` and `isolatedModules` are now baseline-recommended for any project that uses a bundler — which is almost every project. Some 2010s-era flags (`suppressImplicitAnyIndexErrors`, `suppressExcessPropertyErrors`) were deprecated and removed.


The surprising result: the 2026 canonical `tsconfig.json` is *shorter* than the 2020 canonical one even though it is stricter. `strict: true` does more work; `verbatimModuleSyntax` replaces three older flags; the obsolete suppression flags are gone. Marcus's 2020 Verdant config had 22 flags. The 2026 version has 16, and catches more bugs. Subtraction is rare in language ecosystems; treasure it when you see it.


## 9.2 The `any` vs `unknown` Discipline


`any` disables type checking for the value. `unknown` is the safe alternative: you can hold any value, but must narrow before using.


Discipline:


1. Never use `any` in production code without a comment explaining why.
2. Prefer `unknown` for values whose type you do not know yet.
3. When TypeScript fights you, prefer `// @ts-expect-error` with explanation over `as any`.


```
// Bad: silently disables type checking
function process(data: any) {
  return data.value.toUpperCase();
}

// Better: forces narrowing
function process(data: unknown) {
  if (typeof data === 'object' &#x26;&#x26; data !== null &#x26;&#x26; 'value' in data
      &#x26;&#x26; typeof data.value === 'string') {
    return data.value.toUpperCase();
  }
  throw new Error('invalid data');
}

// Acceptable: explicit cast with reason
function process(data: unknown) {
  // We trust the upstream HTTP handler to validate this already.
  // Validation lives in routes/users.ts.
  const validated = data as { value: string };
  return validated.value.toUpperCase();
}
```


The third form is sometimes the right call when you have a real validation boundary upstream. The discipline is to comment it.


### Definition: Type contagion


The property of `any` that any expression that touches an `any` becomes `any` itself. If `data: any`, then `data.value: any`, `data.value.foo(): any`, and assigning that result into a typed variable strips its type. One `any` at the top of an import graph can quietly defeat type checking in twenty downstream files.


In plain terms: `any` is a virus. `unknown` is a quarantine — it stops the type-erasure from spreading.


### Common Misconception


"`as any` and `as unknown as Foo` are the same kind of cast — both bypass the type system." Different. `as any` is permanent: the resulting value is `any`, contagious from there on. `as unknown as Foo` is a single-site escape hatch: the result is `Foo`, fully typed, and the unsafety is localized to that one line. Both are escape hatches, but only the second self-contains. When you must bypass the checker, prefer `as unknown as Foo` (or, better, a Zod / Valibot schema parse).


### Worked Example: Marcus's Verdant API response narrowing


A real pattern from the Verdant codebase. The legacy `/api/users/:id` endpoint returns JSON with no schema. The TS type from the legacy `apiClient.fetchUser()` is `Promise&#x3C;any>`. Marcus's discipline: turn that `any` into a narrowed `User` at the boundary, then never see `any` again downstream.


```
// types.ts
type User = { id: string; name: string; emailVerified: boolean };

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &#x26;&#x26;
    value !== null &#x26;&#x26;
    'id' in value &#x26;&#x26; typeof value.id === 'string' &#x26;&#x26;
    'name' in value &#x26;&#x26; typeof value.name === 'string' &#x26;&#x26;
    'emailVerified' in value &#x26;&#x26; typeof value.emailVerified === 'boolean'
  );
}

// service.ts
async function loadUser(id: string): Promise&#x3C;User> {
  const raw: unknown = await apiClient.fetchUser(id);  // narrow the `any` to `unknown` immediately
  if (!isUser(raw)) {
    throw new Error(`Invalid user response for id=${id}`);
  }
  return raw;  // typed as User from here on
}
```


The first line of `loadUser` does the load-bearing work: `const raw: unknown = await ...` takes the legacy `any` and demotes it to `unknown`. From that point, the TypeScript checker forces every access through `isUser`. In Verdant's Sentry data, this pattern eliminated a class of bugs where a backend change (renaming a field, dropping a property) silently propagated through ten files until something crashed in the UI.


The lesson: at the seam between untyped JS and typed TS, the *first* thing you do is downgrade `any` to `unknown`. The rest is normal narrowing.


## 9.3 `@ts-expect-error` vs `@ts-ignore`


When TypeScript flags something you know is fine, two options:


- **`// @ts-expect-error`**: The next line must have an error. If it does not, TypeScript flags it as redundant. Self-cleaning when the underlying issue is fixed.
- **`// @ts-ignore`**: Suppresses errors on the next line, whether or not there is one. Easier to leave stale.


Use `// @ts-expect-error` with a comment explaining why:


```
// @ts-expect-error: lib type is incorrect, upstream PR is open
const result = legacyApi.fetchSomething();
```


When the lib's types are fixed, `// @ts-expect-error` reports an unused-expect error. You delete the comment and the code is clean. This makes technical debt visible.


`// @ts-ignore` has its place (very old code, urgent bypass), but the bias should be toward `expect-error`.


### Definition: Self-cleaning escape hatch


A code-level error suppression that becomes a *new* error once the underlying problem is fixed, forcing the suppression to be deleted. `@ts-expect-error` is the canonical example: if the next line stops having a type error (because the library fixed its types, because you refactored the function, because TypeScript shipped better inference in a new version), then `@ts-expect-error` itself reports an "Unused '@ts-expect-error' directive" error. The suppression has to be removed for the build to pass.


In plain terms: a self-cleaning escape hatch is a comment that knows when it has outlived its usefulness and yells at you to delete it.


### Common Misconception


"`@ts-expect-error` is always strictly better than `@ts-ignore`." Almost always — but there is one legitimate exception. If you have a line that fails type-checking *only* under specific tsconfig settings (say, only when `noUncheckedIndexedAccess` is on, but the same code is shared with a project that has it off), then `@ts-expect-error` will fail in the "off" configuration because the expected error is not there. In that narrow case, `@ts-ignore` is the right tool. Outside of cross-project shared code, the bias is always toward `@ts-expect-error`.


### Failure-Case Mini-Post-Mortem: Marcus's `@ts-ignore` Debt


By early 2024, Marcus's Verdant codebase had accumulated roughly 80 `// @ts-ignore` comments over five years of TypeScript adoption. Most had been added during the 2022 migration, when the team wanted to get TypeScript shipping fast and was willing to suppress fights they did not have time for. The comments had ages from "yesterday" to "we have no idea who added this in 2020 before this file was even TS." None of them had been audited.


The trigger was turning on `noImplicitOverride: true` for the first time. Marcus had been putting it off because he assumed there would be 5-10 violations to fix. The first compile after enabling the flag produced 41 errors, all in the `@ts-ignore` zone — but, critically, the errors were *suppressed* by the existing `@ts-ignore` comments. The new flag was producing legitimate errors that the old suppressions were hiding.


The audit took two days. Marcus replaced every `// @ts-ignore` with `// @ts-expect-error: &#x3C;reason>`, ran `tsc`, and read the report:


- 38 lines reported "Unused '@ts-expect-error' directive": the underlying error had been silently fixed at some point (by a TypeScript version bump, by a library types update, by a refactor that touched the surrounding code). Those `@ts-ignore`s had been protecting *nothing* for months or years. Marcus deleted all 38.
- 12 lines were legitimate missing-`override` keywords on lifecycle methods (React class component overrides, mostly). Adding `override` fixed them; the suppression came out.
- 7 lines were typo-named methods that *thought* they were overrides but were not. These were real bugs: a misspelled `componentDidMount` (`componentDidmount`) had been silently failing to run for over a year. The suppression had hidden the typo.
- The remaining ~23 were genuine library-types issues with no clean fix. Those kept their `@ts-expect-error` with a comment explaining the upstream issue and a link to the relevant tracking ticket.


Net result: 80 ignores down to 23 expect-errors, 7 silent bugs fixed, 38 dead suppressions removed. The replace-then-audit playbook (replace `@ts-ignore` with `@ts-expect-error`, run `tsc`, delete the ones that no longer have errors, audit the rest) is now Verdant's standard operating procedure when adopting any new strictness flag.


The lesson: `@ts-ignore` is a one-way door. `@ts-expect-error` is a door with an alarm that goes off when nobody is using it anymore. Always prefer the alarm.


## 9.4 Migration Playbook: JS to TS


If you are migrating an existing JavaScript codebase, the playbook:


**Step 1: Set up TypeScript with `allowJs: true`.**


```
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": false,
    "allowJs": true,
    "checkJs": false,
    "outDir": "./dist",
    "rootDir": "./src",
    "esModuleInterop": true,
    "skipLibCheck": true
  }
}
```


This lets TypeScript know about your JS files without strict checking. Your existing JS still works.


**Step 2: Convert files one at a time.**


For each `.js`, rename to `.ts`. Add types where TypeScript complains. Use `any` (with a TODO comment) for the hardest cases initially. Move on.


**Step 3: Once converted, enable strictness incrementally.**


Add `noImplicitAny`, then `strictNullChecks`, then `strict`. Fix the resulting errors. This is the most time-consuming step; budget for it.


**Step 4: Replace TODO `any`s with proper types.**


The hard part. Each `any` is technical debt. Replace one at a time. Use Sentry data to prioritize: which `any` paths actually cause runtime errors?


**Step 5: Add the strictness flags from §9.1.**


`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, etc. Each catches a class of bugs. Fix the resulting errors.


Marcus's playbook at Verdant took three months for ~80,000 lines of JS. Most of the time was step 3-4. The Sentry error-rate drop (60%) came in step 3-4. The strictness-flag drop (additional 15%) came in step 5.


### Worked Example: Marcus's Verdant 18-Month Migration Timeline


The shorthand "three months" hides the real shape of the migration, which stretched from late-2020 PropTypes to mid-2022 fully strict. The compressed version of Marcus's playbook for this book uses "three months" because that is how long the *blocking* work took; the surrounding ramp-up and tail clean-up doubled the wall-clock time.


**Q3 2020 — PropTypes audit (one month).** Verdant was React with PropTypes. Before adding any TypeScript, Marcus tightened the existing PropTypes: every component had to declare props, every prop had to have a `required` annotation or a default. The team treated this as the dress rehearsal for typing — same discipline, no new tooling. By the end, PropTypes coverage was 100% and 14 latent prop bugs had been fixed.


**Q4 2020 — TypeScript foothold (one month).** Set up `tsconfig.json` with `allowJs: true`, `checkJs: false`, `strict: false`, `noEmit: true`. Renamed three small leaf files from `.js` to `.ts` as a pilot. CI ran `tsc --noEmit` alongside the existing build. The pilot files used `any` aggressively; this was deliberate.


**Q1 2021 — Leaf-first conversion (three months).** Renamed `.js` → `.ts` in dependency order: leaf files first (utilities with no Verdant imports), then files that depended only on already-converted leaves, working backward toward the entry points. Each rename triggered a wave of `any` placeholders and TODO comments. The team set a rule: each PR converts at most three files, to keep diffs reviewable. Roughly 200 files converted.


**Q2 2021 — `strictNullChecks` on (two months).** This was the big one. Enabling `strictNullChecks` produced ~600 errors. The team triaged: ~400 were "obviously fine, add `!` non-null assertion or `??` fallback," ~200 were "I am not sure if this can be null, investigate." The second group is where bugs were found. Sentry's null-deref category dropped 45% over the next 90 days.


**Q3 2021 — `strict: true` (one month).** The umbrella flag pulled in everything else: `noImplicitAny`, `strictFunctionTypes`, `strictPropertyInitialization`, etc. Most of the additional errors were class-field initialization (React class components and Mongoose models). The team adopted constructor parameter property syntax (`constructor(private readonly db: Db) {}`) and inline initializers (`name: string = "";`) where appropriate. ~150 errors fixed.


**Q4 2021 — `any` debt repayment (three months).** The TODO-`any`s from Q1 were now the largest source of latent type debt. Marcus pulled a Sentry report grouped by file, ranked files by runtime error count, and converted `any`s to proper types in order of business impact. After the top 20 files, the marginal Sentry-rate drop flattened and the rest of the work could be done at leisure.


**Q1 2022 — Strictness tail flags (one month).** `noUncheckedIndexedAccess` (the painful one — ~200 errors, mostly fixed with `?.` or default values), `exactOptionalPropertyTypes` (~50 errors), `noImplicitOverride` (~80 errors, see the post-mortem above), `noFallthroughCasesInSwitch` (12 real bugs found).


**Q2 2022 — Done (one month of clean-up).** Final removal of `allowJs: true` (the last `.js` files were either deleted or converted). Final config committed and frozen. Marcus wrote the "Verdant TS Configuration: Decisions and Rationale" document that this chapter generalizes.


Total: 18 months. Total `.js` lines converted: ~80,000. Total team-weeks of dedicated migration time: ~30. Sentry net runtime-error reduction across the full window: ~75%.


The most-cited shorthand is "three months." The honest answer is "the urgent parts took three months; the full migration with all strictness took a year and a half." Plan accordingly.


## 9.5 `tsgo`: The Speed Decision


In May 2026, `tsgo` is in preview. The decision points:


- Use `tsc` if your project is small (&#x3C;10K lines) or you need maximum stability.
- Use `tsgo` if compile time is a real bottleneck (full check >30 seconds) and you can accept "preview" risk.
- Plan to migrate to `tsgo` as the default in TypeScript 7 (late 2026 or 2027).


The migration is mechanical: `npm install -g @typescript/tsgo`, then invoke via `npx @typescript/tsgo` (or the installed binary) instead of `tsc`. Note that the bare `tsgo` package on npm is squatted; the correct package name is `@typescript/tsgo`. Microsoft's commitment is *final* semantic equivalence; during the 2025-2026 preview period, documented edge-case divergences exist (variance corners, declaration emission). If a specific feature diverges, file a bug.


For Verdant, which runs CI on a 250K-line monorepo, `tsgo` reduces full type-check from 90 seconds to 12 seconds. That changed the team's developer experience materially.


### The CI / Editor Split


The pattern Marcus settled on at Verdant is *not* "switch the whole team to `tsgo`." It is:


- **CI runs `tsgo`** for the merge-blocking type check. The full repo's 12-second check beats the 90-second `tsc` check; faster CI means more frequent runs and quicker fix cycles.
- **Editors continue to run `tsc`** via the TypeScript Language Server. As of May 2026, `tsgo` does not have a stable Language Server Protocol implementation; the in-editor experience (autocomplete, hover, go-to-definition) is still `tsc`-powered. This is expected to change once `tsgo` ships its own LSP, but until then the split is the right answer.
- **Release builds emit with `tsc`** if you are emitting declarations or transpiled JS. `tsgo` can emit, but during the preview the edge cases (declaration-file emission for advanced types, project-references plumbing) are documented as places where divergence is possible. For libraries shipping `.d.ts` to consumers, the conservative path is `tsc` for emission until `tsgo` reaches stable.


In other words: `tsgo` is a *gating* tool, not yet a full replacement. The CI speed-up is the immediate win; full-team migration waits for stable. Microsoft has committed to final semantic equivalence — once a feature is stable in `tsgo`, the output matches `tsc` line for line. During the 2025-2026 preview, the documented divergences (variance corners in complex generics, some declaration emission edge cases) are why you keep `tsc` in the editor loop.


### Definition: Compiler equivalence (semantic)


Two compilers are *semantically equivalent* if, for every valid input program, they produce the same set of type errors and emit JavaScript with identical runtime behavior. They do not have to produce byte-identical output (whitespace, comment preservation, statement ordering can differ); they have to produce *observationally* equivalent output.


In plain terms: same errors, same behavior. Whitespace can vary.


### Common Misconception


"`tsgo` is bit-for-bit identical to `tsc` already, so I can use it anywhere." Not yet. The 2025-2026 preview has documented edge-case divergences (the TS team publishes these in the `tsgo` repo). For most real-world projects the divergences will never appear; for a few specific patterns (heavily generic libraries, projects emitting `.d.ts` with conditional types), they can. Microsoft has committed to closing these gaps before the TS 7 stable release, but during preview, `tsc` remains the source of truth for any case where the two disagree.


## 9.6 Declaration Files and Ambient Types


Most real projects depend on at least one library whose author did not ship TypeScript types. The recovery path is the declaration file: a `.d.ts` that adds type information to an existing JavaScript module without modifying it.


The simplest case is a single ambient declaration in a `*.d.ts` file at the project root:


```
// types/legacy-color-utils.d.ts
declare module 'legacy-color-utils' {
  export function hex(value: string): { r: number; g: number; b: number };
  export function isValid(value: string): boolean;
}
```


With this file in your project, `import { hex } from 'legacy-color-utils'` now has types. The runtime is unchanged; only the type checker's view of the module is affected. Marcus has a `types/` directory in every Verdant subpackage for exactly this purpose; the files are checked in alongside source, and the `tsconfig.json` `include` field picks them up automatically.


For widely-used libraries, the community has often already done the work: the [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped) repository hosts type definitions for thousands of packages, published to npm under the `@types/` scope. If you depend on `legacy-color-utils` and someone has already written types for it:


```
npm install --save-dev @types/legacy-color-utils
```


The types appear in `node_modules/@types/`; TypeScript picks them up automatically. Always check DefinitelyTyped first before writing your own; the community types are usually maintained, sometimes by the library's actual maintainers.


When you do have to write your own `.d.ts` for a library, the discipline is:


1. **Start narrow.** Type only the surface you actually call. The full API of a library can wait until you actually use the rest of it.
2. **Prefer `unknown` to `any` for fuzzy returns.** Same discipline as §9.2.
3. **Send a PR upstream or to DefinitelyTyped.** If you wrote useful types, others can benefit. Verdant's contributions to DefinitelyTyped grew out of its own internal `types/` directory.


### Definition: Ambient declaration


A TypeScript declaration (`declare module`, `declare const`, `declare function`, etc.) that describes the types of something whose implementation lives outside the current type-checked file set — typically an untyped npm package, a globally-injected variable from a `&#x3C;script>` tag, or a CSS-modules-style import.


In plain terms: ambient declarations are type-only descriptions of things that already exist somewhere else.


### Common Misconception


"If a library does not ship types, it is not safe to use." Untrue. You can write a one-page `.d.ts` for almost any library in an afternoon. The lack of bundled types means you accept some maintenance burden; it does not mean the library is off-limits. The Verdant codebase has roughly 40 `.d.ts` files in `types/` for legacy dependencies that were never typed upstream; most are 10-30 lines each.


## 9.7 `strictFunctionTypes` and Variance: One Footnote


One subtle strictness check worth knowing about: `strictFunctionTypes` makes function-type checking *contravariant* in parameter positions. Translation: a function that accepts more specific arguments is a subtype of one that accepts more general arguments. Practically, this catches:


```
type Animal = { name: string };
type Dog = Animal &#x26; { bark(): void };

const handleAnimal: (a: Animal) => void = (a) => console.log(a.name);
const handleDog: (d: Dog) => void = handleAnimal;  // OK (Animal is more general than Dog)

const handleDog2: (d: Dog) => void = (d) => d.bark();
const handleAnimal2: (a: Animal) => void = handleDog2;  // Error: Dog is more specific
```


The error in the last line catches a real bug: `handleAnimal2` is supposed to work for any Animal, but `handleDog2` requires `bark()` which Animal doesn't have. Without `strictFunctionTypes`, TypeScript would have allowed this assignment and the bug would surface at runtime.


This flag is on by `strict: true`. You do not have to set it separately. Mentioned here because the variance rule is occasionally surprising in callback-heavy code.


### AI Collaboration Sidebar: Morning-Checklist


Marcus uses AI to draft `tsconfig.json` changes when onboarding a new Verdant subpackage. Before merging any AI-generated config, he runs through this checklist:


**Before accepting AI-generated tsconfig changes:**


- * Did the AI set `"moduleResolution": "node"` instead of `"bundler"`? (`node` is the legacy default; `bundler` matches Vite's actual resolution behavior.)
- * Is `"target"` set lower than `"ES2022"`? Modern Verdant code uses optional chaining and logical assignment — downleveling these creates surprises.
- * Did the AI omit `"moduleDetection": "force"`? Without it, files without imports are treated as scripts, not modules, which can cause unexpected global scope leaks.
- * Is `"strict": true` missing or replaced with individual flags? If the AI lists `"noImplicitAny": true, "strictNullChecks": true` separately, it may have omitted `"strictFunctionTypes"` or `"strictBindCallApply"`.
- * Did the AI add `"include"` or `"exclude"` patterns that might accidentally exclude `*.test.ts` files from type checking?
- * Does the `"paths"` section alias anything that the bundler already handles? Duplicate path aliases cause confusing mismatches.
- * Is `"skipLibCheck": true` present? It should be. Without it, type errors inside `node_modules` surface and block builds.


This checklist exists because AI tools are trained on millions of `tsconfig` examples, many of which are old. The 2026 canonical config in §9.1 is the reference; any AI-generated deviation needs a reason.


## 9.X Exercises


### Concept Check


**Q1.** What does `strict: true` do?


**Answer:** Enables a bundle of strictness flags including `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, `strictPropertyInitialization`, and others. It is the modern default.


**Q2.** What does `noUncheckedIndexedAccess` change about array access?


**Answer:** `arr[i]` becomes `T | undefined` instead of `T`. Forces callers to check or use the non-null assertion.


**Q3.** When should you use `// @ts-expect-error` vs `// @ts-ignore`?


**Answer:** Prefer `expect-error` because it self-cleans (flags as unused when the underlying issue is fixed). Use `ignore` only when you need to suppress an error that might not appear.


**Q4.** Why is `unknown` preferred over `any`?


**Answer:** `unknown` forces narrowing before use; `any` silently disables type checking. `any` is contagious; `unknown` contains the unknown-ness.


**Q5.** What is `isolatedModules` and why do bundlers need it?


**Answer:** It ensures each file can be compiled standalone, without cross-file type information leaking into the emitted JS. Bundlers (esbuild, Vite) transpile files in parallel and need this guarantee.


### Application Problems


**Q1.** Set up a new TypeScript project with the §9.1 config. Write a small program with a type error. Verify `tsc --noEmit` catches it.


**Worked answer:** Create a directory, run `npm init -y`, then `npm install --save-dev typescript`. Copy the §9.1 `tsconfig.json` verbatim. Create `src/index.ts` with a deliberate error:


```
function add(a: number, b: number): number {
  return a + b;
}

console.log(add("1", "2"));  // intentional type error
```


Run `npx tsc --noEmit`. You should see:


```
src/index.ts:5:18 - error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
```


Now experiment with the strictness flags. Comment out `noUncheckedIndexedAccess` and add `const arr = [1, 2, 3]; const first: number = arr[0];` — with the flag off, this passes; with it on, it errors because `arr[0]` is `number | undefined`. Each flag in §9.1 has a similar two-line demo you can construct; doing so for unfamiliar flags is the fastest way to internalize what they catch.


**Q2.** Take a JavaScript file and convert it to TypeScript. Use `any` liberally at first, then iteratively replace each `any` with a proper type. Document the process.


**Worked answer:** Start with a real JS utility — let's say a `formatPhone.js` that takes a phone number in various formats and normalizes it.


```
// formatPhone.js (original)
function formatPhone(input) {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 10) return `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
  if (digits.length === 11 &#x26;&#x26; digits.startsWith('1')) return formatPhone(digits.slice(1));
  return null;
}
module.exports = { formatPhone };
```


Step 1: rename to `formatPhone.ts`, add `any` types to get past the compiler:


```
function formatPhone(input: any): any {
  const digits = input.replace(/\D/g, '');
  // ... (rest unchanged)
}
export { formatPhone };
```


Step 2: tighten the parameter. The function clearly expects a string (the `.replace` call would crash on anything else). Change `input: any` to `input: string`.


Step 3: tighten the return. The function returns either a formatted string or `null`. Change `: any` to `: string | null`.


Final:


```
function formatPhone(input: string): string | null {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 10) return `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
  if (digits.length === 11 &#x26;&#x26; digits.startsWith('1')) return formatPhone(digits.slice(1));
  return null;
}
export { formatPhone };
```


Document the process in a comment block at the top of the file: what was the original signature, what assumptions were made about input, what the return type now communicates to callers. This documentation pays off when a future maintainer asks "can I pass a number to this?" — the type says no, and the comment says why.


**Q3.** Add `exactOptionalPropertyTypes: true` to an existing tsconfig and observe the errors that appear. Categorize them: which are real bugs, which are false positives, which are stylistic noise?


**Worked answer:** On Marcus's first run of this flag against a 50,000-line Verdant subpackage, 73 errors appeared. The categorization (which generalizes to most codebases):


- **~40% real semantic bugs** (~30 of 73 in Verdant's case): code that constructed objects with `{ field: someVar }` where `someVar` could be `undefined`. With `exactOptionalPropertyTypes`, an optional field accepting `undefined` is now an error — you have to either omit the field or pass a defined value. Most of these were React props where `undefined` was being passed through chains of conditional rendering; the fix was to use `{...(condition &#x26;&#x26; { field: value })}` to conditionally include the property.
- **~30% false positives from imprecise library types** (~22 of 73): library type definitions that declared properties as `{ field?: string }` but actually accepted `{ field: undefined }`. Fix: a local wrapper that strips `undefined` properties before passing to the library, or a `@ts-expect-error` with a comment pointing to an upstream issue.
- **~30% stylistic noise** (~21 of 73): test fixtures and mock objects that used `undefined` as a placeholder. Cleaning these up improved readability but did not catch bugs.


The 40-30-30 split (bugs/library-friction/stylistic) is roughly what Marcus has seen across multiple Verdant subpackages. Worth turning on; not without cost.


**Q4.** Install `tsgo` and run it on your project. Compare compile time. If `tsgo` produces a different result, file a bug to the TS team.


**Worked answer:** Install with `npm install --save-dev @typescript/tsgo`. Run the existing `tsc --noEmit` and time it (`time npx tsc --noEmit`); then run `time npx @typescript/tsgo --noEmit` and compare. For Verdant's 250K-line monorepo the ratio is roughly 7:1 (90s → 12s). For a small project (say, 5K lines) the ratio is more like 2:1 (8s → 4s) — `tsgo`'s startup cost dominates on small projects, but the steady-state speed-up is still real.


If the two compilers produce different error sets, capture the divergence: write the minimal reproducing file, both error outputs, and a `tsconfig.json` snippet. File an issue at `github.com/microsoft/typescript-go` (the public repo for the `tsgo` work). The TS team has been actively triaging these during the 2025-2026 preview; expect a response within days, not weeks. Genuine divergences are the highest-priority bugs for the preview phase.


### Think Deeper


**Q1.** Strictness flags trade developer friction for bug catching. Is there a diminishing return?


**Position:** Yes, and the canonical config in §9.1 is past the inflection point for almost all real-world projects. The first three flags (`strict`, which bundles `noImplicitAny` and `strictNullChecks` and `strictFunctionTypes`) catch ~80% of the bugs that types can catch, for ~20% of the friction. The next three (`noUncheckedIndexedAccess`, `noImplicitOverride`, `exactOptionalPropertyTypes`) catch ~15% more bugs for ~50% of the remaining friction. The last few flags (`noPropertyAccessFromIndexSignature`, `noFallthroughCasesInSwitch`) catch the long tail.


The argument against "diminishing returns means stop": each marginal flag catches a *different* class of bug. The 5% you catch with `exactOptionalPropertyTypes` is qualitatively different from the 80% you catch with `strict`. If your team has shipped a single bug that `exactOptionalPropertyTypes` would have caught, the flag has paid for itself for the life of the codebase. The friction is front-loaded; the protection is permanent. The §9.1 config is right; the next flag past it (whatever TypeScript ships in 2027) is probably also right.


**Q2.** Migration from JS to TS takes weeks. Is the benefit worth it?


**Position:** For any codebase with more than two contributors or a six-month projected lifetime, yes, unconditionally. The Verdant data: ~75% Sentry runtime-error reduction over 18 months of migration. That number is the median across teams I have talked to; the range is 50-85%, and it is positive for every team that finished the migration.


The argument against: small single-author throwaway scripts. If you are writing a 200-line CLI that will exist for two weeks before you move on, TypeScript is overhead. Anything bigger or longer-lived, TS wins. The "I am not sure" zone is narrower than people think.


**Q3.** `tsgo` is rewriting `tsc` in Go. What does this say about the limits of self-hosting?


**Position:** Self-hosting was a status symbol for languages in the 1990s-2000s and a real engineering virtue (it forced the language to be expressive enough to write a compiler in). In 2026, the engineering virtue is decoupled from the implementation-language choice: TypeScript-the-language is sufficiently expressive; TypeScript-the-implementation-language is not the fastest choice for a compiler. The TS team's decision to port `tsc` to Go is not a confession of language failure; it is a recognition that compiler implementations live under different constraints than user code.


The broader pattern: every fast JavaScript tool of 2024-2026 is written in a non-JS language. esbuild (Go), SWC (Rust), Biome (Rust), Bun (Zig). The JavaScript ecosystem has accepted that the tooling layer is a different problem from the user-code layer, and the tooling layer wins by going native. `tsgo` is part of that pattern. By 2027 the "JavaScript tools written in JavaScript" category will be vestigial; by 2030 it will be a historical footnote.


**Q4.** When should a team *relax* a strictness flag from the canonical config?


**Position:** Almost never on `strict: true` — if you cannot afford `strict`, you cannot afford TypeScript. Specific flags can legitimately be relaxed for specific reasons:


- `exactOptionalPropertyTypes`: relax during a migration if the per-flag error count is so high (>500) that it blocks landing the rest of the config. Re-enable after a focused remediation sprint.
- `noPropertyAccessFromIndexSignature`: relax for codebases heavy in CMS-style content models where bracket-notation access is awkward in templates. The friction-to-benefit ratio is worse here than elsewhere.
- `noUncheckedIndexedAccess`: relax for hot-path code where every array access is preceded by a length check, and the type narrowing cost is measurable. Rare but legitimate.


The discipline: when you relax a flag, leave a comment in `tsconfig.json` explaining *why*, with a link to the issue tracker. A relaxed flag without justification is a future migration blocker.


## Chapter Summary


The 2026 canonical `tsconfig.json` has 16 compiler options that catch a specific bug class each. `strict: true` is the foundation; `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, and the other modern flags add precision. `verbatimModuleSyntax`, `isolatedModules`, and `moduleDetection: "force"` integrate cleanly with modern bundlers.


The discipline: `unknown` over `any`; `@ts-expect-error` over `@ts-ignore`; comment your casts. Migration playbook: enable `allowJs`, convert file by file, enable strictness incrementally, replace `any`s last. `tsgo` accelerates compile time on large codebases; adopt when stable.


This config is **binding workflow #1**. Carry it into any new project. Adjust the `target` and `lib` for your runtime; the rest stays as-is.


Chapter 10 covers the JSDoc-typed JavaScript fourth path, Helena's chosen discipline for Crucible, the deliberate alternative to TypeScript-everywhere. This completes Part II. Part III then takes us into async.

© Socratopia — socratopia.app← PreviousType Programming and Where to StopNext →JSDoc-Typed JavaScript: The Fourth Path•*The canonical tsconfig in 9.1 is binding workflow #1 of the book — copy it, paste it, then read the story for the one or two flags your situation lets you relax. Want to drop your current project's tsconfig in front of us and diff it against Marcus's, flag by flag?

Download FreeSocratopia · No reading required · No language barrier