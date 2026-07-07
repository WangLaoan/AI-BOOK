# Chapter 2: HTML and CSS in 2026


If Chapter 1 was about the wire, this chapter is about what travels on it: the document. Every byte that arrives in a browser becomes, sooner or later, a tree of elements styled by a tree of rules. The shape of that tree decides what a screen reader announces, what Google indexes, and what an LLM citation engine recommends. The styling decides whether your app feels like a 2026 native experience or a 2018 bootstrap-template throwback.


The cultural moment matters. For about a decade — call it 2014 to 2024 — front-end engineering wrote off CSS as the messy problem JavaScript would solve. We built CSS-in-JS libraries, styled-components, emotion, vanilla-extract. We avoided the cascade by inventing scoped class names. We rebuilt accessibility because semantic HTML was "limiting." And then, slowly, the browser caught up. Container queries shipped in every major engine. `:has()` shipped. Cascade Layers shipped. `@scope` shipped. View Transitions shipped. The native `&#x3C;dialog>` element became usable. By 2026, the platform-CSS revival is the dominant aesthetic: write semantic HTML, style with platform CSS, reach for JavaScript only when the platform can't handle it.


This chapter teaches that 2026 sensibility. We will spend a section on semantic HTML as the accessibility-and-SEO foundation (Lena's Currents work depends on this every day), and the rest of the chapter on what modern CSS can now do natively that used to require JavaScript or build-time tooling.


## 2.1 HTML as the Semantic Foundation


A common assumption is that HTML is a "solved" topic: anyone who has built a web app knows it, right? The data says no. Most production apps in 2026 ship with avoidable accessibility violations whose root cause is HTML, not ARIA. The fastest way to make a site accessible is not to learn ARIA roles; it is to use the right HTML elements.


### Definition: Semantic HTML


Semantic HTML is HTML that uses elements for what they mean, not for what they look like. A `&#x3C;button>` is for triggering an action; a `&#x3C;nav>` is for navigation regions; a `&#x3C;main>` is for the page's primary content. A `&#x3C;div>` and a `&#x3C;span>` are *flat* — they carry no meaning. The promise of semantic HTML is that a screen reader, a search crawler, an LLM, and a reader-mode parser can all read the document and reach the same conclusion about its structure.


In plain language, this means: pick the element that names what the thing is, not the element that's easiest to style. The browser's default styles for a `&#x3C;button>` are not the problem — they are easy to overwrite. The semantic accessibility of `&#x3C;button>` (keyboard focusable, activates on Enter and Space, announces as "button" to a screen reader) is the gift.


### The cost of a `&#x3C;div>`


Consider Lena reviewing an LLM-generated component at *Currents*. The component, ostensibly a podcast subscribe button:


```
function SubscribeButton({ onClick }: { onClick: () => void }) {
  return (
    &#x3C;div className="rounded bg-blue-500 px-4 py-2 text-white" onClick={onClick}>
      Subscribe
    &#x3C;/div>
  );
}
```


This component looks fine. It works fine for a sighted mouse user. It fails for everyone else, and it fails in ways the developer cannot easily see:


1. It is not keyboard-focusable. A user navigating with Tab will skip past it.
2. It does not respond to Enter or Space. Even if the user could focus it (by setting `tabindex={0}`), the click handler would not fire on keyboard activation.
3. It is announced as "Subscribe" by a screen reader, with no role. The user does not know it is interactive.
4. It does not get the `:focus-visible` style that the browser provides automatically.
5. It cannot be submitted as part of a form.


Every one of these problems disappears with one change: use `&#x3C;button>`.


```
function SubscribeButton({ onClick }: { onClick: () => void }) {
  return (
    &#x3C;button
      type="button"
      onClick={onClick}
      className="rounded bg-blue-500 px-4 py-2 text-white"
    >
      Subscribe
    &#x3C;/button>
  );
}
```


This is Lie-3 (Inaccessible markup) in its most common form. It is also the *easiest* lie to detect: any time you see `onClick` on a `&#x3C;div>` or `&#x3C;span>`, you have found one. Most LLM-generated UI does this constantly because the model was trained on a corpus where divs-with-onClick are common; the model has no aesthetic stake in semantic correctness.


### The structural element vocabulary


Modern HTML offers a precise vocabulary for page structure. Use it.


- `&#x3C;header>`: the introductory content of a page or section.
- `&#x3C;nav>`: a region containing navigation links. Multiple navs are fine (primary, footer, sidebar).
- `&#x3C;main>`: the primary content of the page. Exactly one per page.
- `&#x3C;article>`: a self-contained piece of content (blog post, podcast description, news item).
- `&#x3C;section>`: a thematic grouping of content, generally with a heading.
- `&#x3C;aside>`: content tangentially related to the surrounding content (sidebars, callouts).
- `&#x3C;footer>`: the closing content of a page or section.
- `&#x3C;figure>` and `&#x3C;figcaption>`: an image or diagram with its caption.


A reader-mode parser uses these elements to extract the article from the chrome. A screen reader announces them as "navigation," "main," "complementary." A search crawler weights content inside `&#x3C;main>` more heavily than content inside `&#x3C;nav>`. An LLM citation engine often quotes text from `&#x3C;article>` regions and skips boilerplate.


### Definition: Heading Hierarchy


Heading elements (`&#x3C;h1>` through `&#x3C;h6>`) form the document's outline. Screen reader users navigate by headings the way sighted users skim with their eyes. The rule is simple: headings should reflect logical structure, not visual weight.


In plain language, this means: pick the level by *what role the heading plays in the document*, not by *how big you want the text to look*. Style is separate; that's what CSS is for.


The canonical structure for a podcast episode page:


```
&#x3C;article>
  &#x3C;header>
    &#x3C;h1>The Real Cost of Tabs vs. Spaces — Episode 142&#x3C;/h1>
    &#x3C;p>With Diego Morales of Loom · 38 minutes&#x3C;/p>
  &#x3C;/header>

  &#x3C;section>
    &#x3C;h2>Show Notes&#x3C;/h2>
    &#x3C;p>...&#x3C;/p>
  &#x3C;/section>

  &#x3C;section>
    &#x3C;h2>Transcript&#x3C;/h2>
    &#x3C;h3>00:00 — Cold Open&#x3C;/h3>
    &#x3C;p>...&#x3C;/p>
    &#x3C;h3>04:12 — Why TypeScript Won&#x3C;/h3>
    &#x3C;p>...&#x3C;/p>
  &#x3C;/section>

  &#x3C;footer>
    &#x3C;nav aria-label="Episode navigation">
      &#x3C;a href="/episodes/141">Previous Episode&#x3C;/a>
      &#x3C;a href="/episodes/143">Next Episode&#x3C;/a>
    &#x3C;/nav>
  &#x3C;/footer>
&#x3C;/article>
```


There is exactly one `&#x3C;h1>`. Sections introduce `&#x3C;h2>`s. A transcript inside the "Transcript" section uses `&#x3C;h3>`s, never skipping a level. A screen reader user can press `1`, `2`, `3` to navigate by level, and the document outline matches what a sighted reader sees.


### Common Misconception


A common mistake is to write `&#x3C;h1>` for whatever you want to be largest on the page, and to write `&#x3C;h2>` for whatever you want to be slightly smaller. The mistake is treating heading elements as visual sizes. The visual size is set by CSS — you can make an `&#x3C;h2>` larger than an `&#x3C;h1>` if you want to — and the heading level is set by document structure. Picking levels by visual size produces broken outlines that screen readers misread; picking by structure produces correct outlines that any stylesheet can re-skin.


A second common mistake is to put multiple `&#x3C;h1>`s on a page because each "feels like the main heading of its section." HTML5 originally permitted this via the "outline algorithm," and you will still find tutorials from 2014 advising it. The outline algorithm was never implemented in any browser or assistive tech; in practice, one `&#x3C;h1>` per page is the rule, and `&#x3C;h2>` through `&#x3C;h6>` form the rest of the outline.


### Forms — the original interactive HTML


Forms are where semantic HTML earns its keep most visibly. A correctly written form gives you, for free: keyboard navigation, native validation, autocomplete, password manager integration, and progressive enhancement (the form works without JavaScript). Most LLM-generated forms reinvent some of this in JavaScript and break the rest.


```
&#x3C;form action="/api/signup" method="post">
  &#x3C;fieldset>
    &#x3C;legend>Create your Currents account&#x3C;/legend>

    &#x3C;label for="email">Email&#x3C;/label>
    &#x3C;input
      type="email"
      id="email"
      name="email"
      required
      autocomplete="email"
      placeholder="you@example.com"
    />

    &#x3C;label for="password">Password&#x3C;/label>
    &#x3C;input
      type="password"
      id="password"
      name="password"
      required
      minlength="12"
      autocomplete="new-password"
    />

    &#x3C;button type="submit">Create account&#x3C;/button>
  &#x3C;/fieldset>
&#x3C;/form>
```


Six things this form gets right by being plain HTML:


1. `type="email"` triggers an email keyboard on mobile and built-in email-format validation.
2. `autocomplete="email"` and `autocomplete="new-password"` let password managers do their job.
3. `&#x3C;label for="...">` and `&#x3C;input id="...">` paired correctly let a screen reader announce the field name when focused, and let a sighted user click the label to focus the input.
4. `&#x3C;fieldset>` and `&#x3C;legend>` group the fields and provide a screen-reader-friendly description.
5. `required` and `minlength` produce native validation messages without any JavaScript.
6. `action` and `method` mean the form submits even with JavaScript disabled — progressive enhancement.


This is the form the AI-generated version often rebuilds with `&#x3C;div>`s, `useState`, and a custom validation library. Lie-3 again.


## 2.2 CSS as the Platform: Cascade Layers


For most of CSS's history, specificity was the bug nobody could fix. The cascade resolves conflicts between rules by computing each rule's specificity (a four-tuple `(inline, IDs, classes, elements)`) and picking the highest. The trouble: large stylesheets accumulate specificity wars. Someone writes `.btn { background: blue; }`; later someone writes `.sidebar .btn { background: red; }` to override it; later someone needs to override that and writes `.sidebar .btn.btn-primary { background: green; }`. The specificity climbs, the codebase rots, and every new rule is fighting the previous ones.


CSS-in-JS solved this by abandoning the cascade: generate unique class names per component, never share. That worked but it threw away one of CSS's superpowers: the cascade is *useful*, it just needs structure.


Cascade Layers are the structure.


### Definition: Cascade Layer


A Cascade Layer is a named group of CSS rules whose precedence is decided by the order in which the layers are declared, not by the specificity of the rules inside them. Rules in a later-declared layer win over rules in an earlier-declared layer, regardless of how specific each rule is.


In plain language, this means: you draw the architectural boundaries explicitly. The base layer's `body { font: ...; }` will lose to the components layer's `.btn { font: ...; }` even if the base layer's selector were somehow more specific — because layers override specificity.


### A worked layer architecture


A typical 2026 layer setup for a design-system-driven app like *Currents*:


```
@layer reset, base, tokens, components, utilities, overrides;

@layer reset {
  *, *::before, *::after {
    box-sizing: border-box;
  }
  body {
    margin: 0;
    line-height: 1.5;
  }
}

@layer base {
  body {
    font-family: var(--font-body);
    color: var(--color-text);
    background: var(--color-background);
  }
}

@layer tokens {
  :root {
    --color-brand-500: oklch(60% 0.18 250);
    --color-text: oklch(20% 0 0);
    --color-background: oklch(99% 0 0);
    --space-1: 0.25rem;
    --space-2: 0.5rem;
    --space-3: 0.75rem;
    --space-4: 1rem;
    --space-6: 1.5rem;
    --radius-md: 0.375rem;
    --font-body: 'Inter Variable', system-ui, sans-serif;
  }

  :root[data-theme="dark"] {
    --color-text: oklch(95% 0 0);
    --color-background: oklch(15% 0 0);
  }
}

@layer components {
  .btn {
    padding: var(--space-2) var(--space-4);
    border-radius: var(--radius-md);
    background: var(--color-brand-500);
    color: white;
    border: none;
  }
}

@layer utilities {
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
}

@layer overrides {
  /* hard overrides; use sparingly */
}
```


The `@layer reset, base, tokens, components, utilities, overrides;` line at the top declares the order. Anything in `components` beats anything in `tokens`; anything in `overrides` beats everything. Each layer has a clear job. You no longer need `!important`; you no longer need to escalate specificity to win a conflict; you just put the override-y rule in the appropriate layer.


### The unlayered baseline


Rules outside any `@layer` block participate in the cascade as if they were in an *implicit layer at the very end* — they beat all explicit layers. This is by design: third-party CSS you cannot control (a vendor widget's stylesheet) ends up in the unlayered baseline by default, and you can intentionally put your layered rules in their place. To prevent third-party CSS from winning, you wrap it: `@import url("vendor.css") layer(vendor);` puts the third-party rules in a `vendor` layer you control.


### Migration strategy


If you have a legacy stylesheet with specificity wars, you don't need to rewrite it. You can wrap it in a single layer and put your new code in a later layer:


```
@layer legacy, modern;

@layer legacy {
  @import url("./old-stylesheet.css");
}

@layer modern {
  .btn { /* your new rule wins without escalating specificity */ }
}
```


That's a 10-line refactor that gives you back control of the cascade. Tailwind 4 (Chapter 16) uses layers under the hood; shadcn/ui's CSS variables system assumes them.


## 2.3 Container Queries — Per-Component Responsiveness


For 20 years, "responsive" meant "media queries based on viewport width." Media queries are global: the browser asks "is the viewport at least 768 px wide?" and applies styles accordingly. The catch: components don't live in viewports. A sidebar card has different layout needs than the same card centered in the page; a card inside a modal has different needs than a card in a grid. Media queries can't see any of that; they only see the viewport.


Container queries fix this.


### Definition: Container Query


A container query is a CSS rule that responds to the size of an ancestor *container element*, not the viewport. You declare a container with `container-type: inline-size`, and you write `@container (...)` queries that target it.


In plain language, this means: a component can be styled based on the size of its parent. The same component, placed in a narrow sidebar and a wide grid, can choose different layouts on its own — no JavaScript, no `window.innerWidth`.


### A worked example


The episode card at *Currents* needs three layouts:


- **Narrow** (sidebar, &#x3C; 320 px): stacked image and text.
- **Medium** (grid, 320–500 px): image left, text right, single column.
- **Wide** (hero, > 500 px): image left, text right, with a description column.


Without container queries, this requires media queries that hard-code which layout to use in which page region. With container queries:


```
.episode-card-container {
  container-type: inline-size;
  container-name: card;
}

.episode-card {
  display: grid;
  gap: var(--space-3);
  grid-template-columns: 1fr;
}

@container card (min-width: 320px) {
  .episode-card {
    grid-template-columns: 96px 1fr;
  }
}

@container card (min-width: 500px) {
  .episode-card {
    grid-template-columns: 144px 1fr 200px;
  }
}
```


Now the same `&#x3C;div class="episode-card-container">&#x3C;article class="episode-card">...&#x3C;/article>&#x3C;/div>` markup adapts wherever you put it. The sidebar instance is narrow; the grid instance is medium; the hero instance is wide. No media queries; no logic in JavaScript; no rerender on resize.


Container queries are the single biggest improvement to CSS layout since flexbox. Components in a 2026 design system should be container-aware by default.


### The container-aware mental model


A useful mental shift: stop thinking "this layout breaks at 768 px viewport." Start thinking "this card needs at least 320 px to fit the image+text layout." The first is a global constraint; the second is a local fact about the component. Local facts compose; global constraints fight.


## 2.4 `:has()` — The Parent Selector


CSS lacked one piece for 25 years: a way to style a parent based on its children. Selectors went *downward* — `.parent .child` styles the child — but never *upward*. `:has()` is the upward selector, and it is a quietly revolutionary change to what CSS can express.


### Definition: `:has()` Selector


`:has(&#x3C;selector>)` matches an element if the element contains a descendant matching the inner selector. Combined with sibling combinators (`+`, `~`), it can also match an element based on its siblings.


In plain language, this means you can now write "the form that has an invalid field" or "the card whose image failed to load" or "the section that has at least one paragraph" — and style those elements directly, without JavaScript.


### A worked example


A signup form should highlight itself in red if any of its fields is invalid:


```
form:has(:invalid) {
  border-left: 4px solid red;
}
```


That's the entire rule. No JavaScript watcher. No state. The browser's own validity machinery tells `:has()` when the form contains an invalid field, and the form restyles.


More examples:


```
/* Layout shifts when a sidebar exists */
.layout:has(> .sidebar) {
  grid-template-columns: 240px 1fr;
}

.layout:not(:has(> .sidebar)) {
  grid-template-columns: 1fr;
}

/* Style a label whose paired input is focused */
label:has(+ input:focus) {
  color: var(--color-brand-500);
}

/* Hide an "empty state" element when the list has any items */
.list:has(.list-item) + .empty-state {
  display: none;
}
```


The "label paired with focused input" used to require JavaScript on every form. The "empty state" used to require a state flag. Both are now declarative CSS.


### Performance note


`:has()` is genuinely cheap in 2026 browsers — the implementation is incremental. You do not need to avoid it for perf reasons. The pitfalls are clarity: a long chain like `.container:has(.card:has(.image:has(.failed)))` is hard to read. Keep the inner selectors simple; pull out intermediate classes if needed.


## 2.5 `@scope` — Bounded Selector Scope


`@scope` is the third member of the 2024–2025 platform-CSS revival. It lets you write rules that apply only inside a *scoped subtree* of the DOM, and optionally that *stop* descending at a "lower bound." This is the native answer to the "scoped styles" problem that motivated CSS-in-JS in the first place.


### Definition: `@scope` Block


An `@scope` block (`@scope (&#x3C;root>) to (&#x3C;limit>) { ... }`) restricts the rules inside it to elements between the root and the limit in the DOM tree. The lower bound is optional; without it, the scope extends to all descendants.


### A worked example


A podcast card has a "play" button. Inside the card, you want `.play-button` to be circular. But the card might contain other cards (nested recommendations), and you don't want the nested card's play button to inherit the outer styling.


```
@scope (.podcast-card) to (.podcast-card .podcast-card) {
  .play-button {
    width: 48px;
    height: 48px;
    border-radius: 50%;
  }
}
```


The `to (.podcast-card .podcast-card)` clause stops the scope at any nested `.podcast-card`, so the inner card's `.play-button` is not affected. If the nested card *also* needs `.play-button` styling — say, a smaller variant — it needs its own `@scope` rule (e.g. `@scope (.podcast-card .podcast-card) { .play-button { ... } }`); the outer scope deliberately does not reach into the nested subtree. Browser support shipped in 2024; in 2026 it is universal.


`@scope` is more niche than `:has()` or container queries — most teams reach for it less often — but it is the right answer when you need it, and the alternative (BEM naming, unique CSS Modules class hashes) is more cumbersome.


## 2.6 View Transitions — Page Transitions Without a Library


For years, "smooth page transitions" meant a JavaScript animation library, a single-page app framework, or both. The View Transitions API gives you cross-document transitions natively.


### Definition: View Transitions API


The View Transitions API lets the browser capture a snapshot of the current page state, perform a DOM mutation, and animate between the before-and-after states. Two variants exist: same-document (within an SPA), and cross-document (across two full HTML page loads, new in 2024).


### Same-document transition


The simplest case: a like button that morphs into a "liked" state.


```
async function toggleLike(button: HTMLButtonElement) {
  if (!document.startViewTransition) {
    // Fallback for older browsers: just toggle without animation.
    button.classList.toggle('liked');
    return;
  }

  const transition = document.startViewTransition(() => {
    button.classList.toggle('liked');
  });

  await transition.finished;
}
```


The browser snapshots the page; runs the DOM mutation inside the callback; snapshots the new state; and crossfades between the two over ~250 ms. Elements you want to animate as "the same element across the transition" get a `view-transition-name` in CSS:


```
.like-icon {
  view-transition-name: like-icon;
}
```


Now if the icon moves or changes shape during the mutation, the browser interpolates between its old and new positions. This is the same animation primitive React Router and Next.js use under the hood for their `&#x3C;Link>` transitions in 2026.


### Cross-document transition


The 2024 cross-document extension lets full multi-page navigations animate. Opt in once:


```
&#x3C;head>
  &#x3C;meta name="view-transition" content="same-origin" />
&#x3C;/head>
```


Now navigating between any two pages on the same origin runs a view transition. Each page can declare its own `view-transition-name` on shared elements (the article title, for instance), and the browser animates them across the page load. This is the magic that makes an MDN article navigation feel like an SPA without anyone shipping an SPA.


The View Transitions API is one of the strongest 2026 arguments for the "platform-CSS revival" thesis: a feature that previously demanded a framework now ships in a 10-line vanilla implementation.


## 2.7 The Native `&#x3C;dialog>` and Popover API


Two of the most common UI primitives — modals and popovers — used to require a library. By 2026 they are both platform features.


### `&#x3C;dialog>` — the modal element


```
&#x3C;button id="open-btn">Open&#x3C;/button>

&#x3C;dialog id="confirm">
  &#x3C;form method="dialog">
    &#x3C;h2>Confirm subscription?&#x3C;/h2>
    &#x3C;p>You're subscribing to the Currents weekly newsletter.&#x3C;/p>
    &#x3C;button value="cancel">Cancel&#x3C;/button>
    &#x3C;button value="confirm">Subscribe&#x3C;/button>
  &#x3C;/form>
&#x3C;/dialog>

&#x3C;script>
  const dialog = document.getElementById('confirm');
  document.getElementById('open-btn').onclick = () => dialog.showModal();
&#x3C;/script>
```


`showModal()` opens a true modal with a backdrop. The browser handles: focus trap, Escape to dismiss, focus restoration when closed, and the `::backdrop` pseudo-element you can style. The `&#x3C;form method="dialog">` pattern lets clicked buttons submit the dialog with their `value`. The button's `value` attribute becomes `dialog.returnValue` when the form submits; read it via `dialog.addEventListener('close', () => console.log(dialog.returnValue))`. This is what shadcn/ui's `&#x3C;Dialog>` wraps under the hood in 2026.


### `popover` — the lightweight overlay


For non-modal overlays (menus, tooltips, click-away panels), the new `popover` attribute is the right tool:


```
&#x3C;button popovertarget="user-menu">Profile&#x3C;/button>

&#x3C;div id="user-menu" popover="auto">
  &#x3C;a href="/account">Account&#x3C;/a>
  &#x3C;form action={signOutAction}>
    &#x3C;button type="submit">Sign out&#x3C;/button>
  &#x3C;/form>
&#x3C;/div>
```


(Here `signOutAction` is an imported Server Action — e.g. `import { signOutAction } from '@/app/actions/auth'`. Server Actions automatically receive CSRF protection via SameSite cookies plus Origin checks; if you write this as a plain API route instead, you must add CSRF tokens manually — see Chapter 19.)


`popover="auto"` makes the panel light-dismiss (click outside to close); `popover="manual"` requires explicit code to close. The browser handles top-layer rendering (the popover is above scrolling content automatically), Escape key handling, and tab navigation. Combined with CSS Anchor Positioning (also a 2024 platform addition), popover lets you build full menus and tooltips with zero JavaScript layout code.


The trend is unmistakable: every UI primitive that used to be a `react-modal`, `react-aria-tooltip`, or `floating-ui` dependency now has a native answer. The dependency may still earn its place for accessibility polish or advanced behavior, but the *baseline* is the platform.


## 2.8 OKLCH and the Modern Color Model


A quieter 2024 shift that reaches every 2026 stylesheet: color models. CSS now natively supports perceptually-uniform color spaces — `oklch()`, `oklab()`, `lch()` — and the change is real.


The problem with `rgb(255, 0, 0)` and `#ff0000` is that they encode color in the way display hardware reads it, not the way humans see it. `#ff0000` and `#ff8800` look very different in *perceived* brightness, but their R+G+B values say otherwise. As a result, RGB-based palette math (lighten by 10%, find a complementary color) produces visually inconsistent results. Tailwind's classic gradient palettes (`gray-100`, `gray-200`, etc.) had to be hand-tuned because RGB math couldn't pick a uniform scale.


OKLCH (Oklab Lightness, Chroma, Hue) is perceptually uniform. `oklch(60% 0.18 250)` and `oklch(60% 0.18 350)` have the same perceived lightness. This makes palette math actually work.


```
:root {
  --brand-500: oklch(60% 0.18 250);
  --brand-400: oklch(70% 0.15 250);
  --brand-600: oklch(50% 0.20 250);
  --brand-700: oklch(40% 0.22 250);
}
```


Tailwind 4 ships with OKLCH-based palettes by default. shadcn/ui uses OKLCH for its theme tokens. You should too. The migration is non-trivial only if you have an existing palette pinned by hex; for new work, OKLCH is the right starting point.


## 2.9 CSS Logical Properties — Internationalization-Ready


A subtle but pervasive change: `margin-left` and `margin-right` are dying.


The problem is RTL languages (Arabic, Hebrew, Persian). A button with `margin-left: 1rem` is *physically* left-aligned. In RTL, the layout flips: the button should now have margin on the *start* side, which is on the right. Hard-coded physical properties break RTL layouts.


Logical properties fix this. Instead of `margin-left`, write `margin-inline-start`. Instead of `padding-top`, write `padding-block-start`. The browser handles the LTR/RTL mapping.


| Physical | Logical |
|---|---|
| `margin-left` | `margin-inline-start` |
| `margin-right` | `margin-inline-end` |
| `padding-top` | `padding-block-start` |
| `width` | `inline-size` |
| `height` | `block-size` |
| `top` | `inset-block-start` |
| `left` | `inset-inline-start` |
| `text-align: left` | `text-align: start` |


In 2026, write logical properties by default. Even if you do not currently support RTL, you may add a language later, and logical properties cost nothing to use up front. Tailwind 4 generates utility classes for logical properties (`ms-4` for `margin-inline-start: 1rem`); shadcn/ui's components are logical-properties-based.


## 2.10 Bringing It Together — A Page in 2026


Let us look at what a 2026 page actually looks like. Here is a stripped-down version of Lena's podcast-card component:


```
// PodcastCard.tsx
type Episode = {
  id: string;
  title: string;
  description: string;
  artwork: string;
  publishedAt: string;
};

export function PodcastCard({ episode }: { episode: Episode }) {
  return (
    &#x3C;article className="podcast-card-container">
      &#x3C;div className="podcast-card">
        &#x3C;img
          src={episode.artwork}
          alt=""
          width={144}
          height={144}
          loading="lazy"
          decoding="async"
        />
        &#x3C;div className="podcast-card__body">
          &#x3C;h3 className="podcast-card__title">{episode.title}&#x3C;/h3>
          &#x3C;p className="podcast-card__description">{episode.description}&#x3C;/p>
          &#x3C;time dateTime={episode.publishedAt} className="podcast-card__date">
            {new Date(episode.publishedAt).toLocaleDateString()}
          &#x3C;/time>
        &#x3C;/div>
        &#x3C;div className="podcast-card__actions">
          &#x3C;button
            type="button"
            popovertarget={`menu-${episode.id}`}
            aria-label="Episode actions"
          >
            ⋯
          &#x3C;/button>
          &#x3C;div id={`menu-${episode.id}`} popover="auto" className="menu">
            &#x3C;button type="button">Add to queue&#x3C;/button>
            &#x3C;button type="button">Share&#x3C;/button>
            &#x3C;button type="button">Mark unplayed&#x3C;/button>
          &#x3C;/div>
        &#x3C;/div>
      &#x3C;/div>
    &#x3C;/article>
  );
}
```


```
@layer components {
  .podcast-card-container {
    container-type: inline-size;
    container-name: card;
  }

  .podcast-card {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
    padding: var(--space-4);
    border-radius: var(--radius-md);
    background: var(--color-card);
    color: var(--color-card-text);
  }

  @container card (min-width: 320px) {
    .podcast-card {
      grid-template-columns: 96px 1fr auto;
    }
  }

  @container card (min-width: 500px) {
    .podcast-card {
      grid-template-columns: 144px 1fr auto;
    }
  }

  .podcast-card:has(.menu:popover-open) {
    box-shadow: 0 0 0 2px var(--color-brand-500);
  }

  .podcast-card__title {
    margin-block: 0 var(--space-1);
    font-size: 1.125rem;
    font-weight: 600;
  }

  /* Anchor Positioning: the trigger button declares an anchor name,
     and the menu binds to it and positions relative to its edges. */
  .podcast-card__actions > button[popovertarget] {
    anchor-name: --menu-anchor;
  }

  .menu {
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: var(--space-2);
    position-anchor: --menu-anchor;
    inset-inline-start: anchor(end);
  }
}
```


Six 2026 idioms in 50 lines: semantic HTML (`&#x3C;article>`, `&#x3C;time>`, `&#x3C;button>`), Cascade Layers, OKLCH-backed tokens, container queries for responsive layout, `:has(.menu:popover-open)` for state-driven styling without JS, popover for the menu, logical properties (`margin-block`, `inset-inline-start`), and CSS Anchor Positioning (`anchor(end)`). No `useEffect`. No JS layout code. No window listeners.


This is what platform-CSS revival means in practice. The chapter that follows (Chapter 3) adds TypeScript; the chapter after (Chapter 4) introduces React. But the 2026 baseline — the document and its styling — is what you just saw.


Across town, Hannah at *Sketchpad* spent a Tuesday night shipping the marketing hero for a new product launch. She prompted v0 with the brief, took the Tailwind 4 + container-queries scaffold it produced, and had a working page in the staging environment by midnight — a workflow that would have taken a week in 2022. The next morning, her accessibility lead opened the PR and noticed v0 had silently lowered all the `&#x3C;section>` and `&#x3C;article>` wrappers to `&#x3C;div>`s, dropped the `&#x3C;h1>` to an `&#x3C;h2>` to "match the visual hierarchy," and replaced the form's `&#x3C;label for=...>` pairs with floating placeholders. The page looked identical and scored 100 on Lighthouse, but it was opaque to screen readers and to the AI crawlers that would later try to cite it. This is Lie-3 (the *Compositional Lie*) showing up in its purest form: the LLM optimized for the visual surface and stripped the semantic skeleton the surface depends on. Hannah rewrote the wrappers by hand before merging — a five-minute fix, but only because she knew to look.


## 2.11 Exercises


### Concept Check


**Q1.** A developer writes `&#x3C;div role="button" tabindex="0" onClick={onClick} onKeyDown={(e) => e.key === 'Enter' &#x26;&#x26; onClick()}>Save&#x3C;/div>` and argues it's "accessible." List three things this still gets wrong compared to using `&#x3C;button>`. Why is the `&#x3C;button>` element worth ~30 lines of saved hand-rolled accessibility code?


Hint
Walk through the keyboard activation contract for a real button: Enter, Space, focus visibility, form submission.


**Answer:** Three issues remain even after the manual ARIA work. First, the handler only catches Enter; native `&#x3C;button>` also activates on Space, which assistive tech users (and many keyboard users) rely on. Second, `:focus-visible` is not applied automatically to a div with `role="button"` in all browsers, so the focus ring is inconsistent or missing. Third, the element cannot participate in form submission (`type="submit"`); a real submit button has implicit type and triggers the form's submit. There are several other quieter issues: the `aria-disabled` state has to be hand-managed; `pointer-events` semantics differ; the click event's `target` analysis is different. The native `&#x3C;button>` is roughly 30 lines of accessibility work compressed into 6 characters of HTML. Every "I'll just use a div and add ARIA" produces about a dozen new failure modes; very few teams catch them all. The rule: when an HTML element exists for the job, use it.


**Q2.** Explain why container queries are not just "nicer media queries." Give a concrete UI case where a media-query solution actively cannot work and a container-query solution can.


Hint
Think about reusing the same component in multiple page regions.


**Answer:** Media queries answer "how wide is the viewport?" Container queries answer "how wide is my parent?" The two questions diverge whenever the same component appears in multiple page regions at the same viewport width. Concrete case: a podcast card that appears in (a) a sidebar 280 px wide, (b) a main-content grid cell 420 px wide, (c) a hero region 700 px wide — all on the same 1280 px-wide desktop viewport. A media query cannot distinguish among the three placements; the viewport is 1280 in every case. The component would have to know its placement to pick a layout, which couples the component to its parent and breaks reuse. With container queries, the component asks "how wide is my container?" and each placement renders the appropriate layout independently. This is the structural argument: media queries assume one global page layout; container queries treat layout as a *local* property of the component-in-its-context.


**Q3.** Why is OKLCH preferred over hex / RGB for design-token palettes? Give one example where RGB math fails and OKLCH math succeeds.


Hint
Think about perceptual uniformity — what happens when you shift a hue by 90 degrees.


**Answer:** RGB encodes color in display-device terms, not perceptual terms. Two colors with similar RGB values can have very different perceived lightnesses, and two colors with very different RGB values can look equally bright. As a result, RGB-based palette transforms (lighten by 10%, rotate hue by 60 degrees) produce visually uneven results. OKLCH (Oklab Lightness, Chroma, Hue) is perceptually uniform: a 10% lightness change looks the same regardless of hue, and a hue rotation preserves perceived brightness. Concrete case: take `#3B82F6` (a bright blue) and try to make a "matching" red by rotating the hue mathematically — in RGB you cannot, because there is no hue concept; in HSL the rotation produces `#F63B5C`, but `F6` in red versus blue produces different perceived lightnesses, and the red looks too dark. In OKLCH, `oklch(60% 0.18 250)` (the blue) and `oklch(60% 0.18 30)` (a red at the same lightness and chroma) actually look like the same brightness. Tailwind 4's palettes are OKLCH-based for exactly this reason: every shade in the `red-500` and `blue-500` scales has the same perceived lightness, so a designer can swap colors without rebalancing the rest of the design.


**Q4.** An LLM generates this CSS to style "the form when an input inside it has a validation error":


```
.form-has-error {
  border: 1px solid red;
}
```


…and a JavaScript file that watches for `change` events and toggles `.form-has-error` on the parent form. Rewrite this in pure CSS using a 2026 feature. Explain what the LLM was doing wrong and why.


Hint
The browser already knows when an input is invalid.


**Answer:** The 2026 idiom is:


```
form:has(:invalid) {
  border: 1px solid red;
}
```


That is the entire replacement. No JavaScript, no event listener, no class toggle. The LLM produced 2018-vintage code because its training data is full of 2018-vintage solutions — JavaScript was the only way to express "parent has an invalid child" before `:has()` shipped (2023 in all engines, universally available in 2024). The LLM was wrong in two ways: first, it doesn't know `:has()` exists in the 2026 platform; second, it reinvented in JavaScript what the browser already tracks (input validity, available via the `:invalid` pseudo-class). Lie-6 (CSS that doesn't scale) often manifests this way: the LLM writes a JS reimplementation of a platform feature, and the JS path accumulates over time.


**Q5.** Compare `&#x3C;dialog>` with a hand-rolled React modal that uses `position: fixed`, manual focus trap logic, and an Escape key handler. List five accessibility behaviors the native `&#x3C;dialog>` handles for you.


Hint
Focus, keyboard, restoration, stacking, and screen-reader announcement.


**Answer:** Five behaviors `&#x3C;dialog>` (specifically `showModal()`) handles natively:


1. **Focus trap**: focus is constrained to the dialog while it's open; Tab and Shift+Tab cycle within the dialog.
2. **Initial focus**: the first focusable element (or the dialog itself) receives focus on open, so screen reader users land inside the dialog immediately.
3. **Focus restoration**: when the dialog closes, focus returns to the element that opened it. Hand-rolled modals routinely forget this.
4. **Escape to dismiss**: the browser handles Escape; close events fire and code can prevent if needed.
5. **Top-layer stacking**: the modal renders in a special browser-managed top layer above all other content, including z-indexed elements. Hand-rolled modals fight z-index wars and lose to stickly headers, scrollbars, browser autofill dropdowns, and so on.


Add to that: the `::backdrop` pseudo-element is automatically rendered and styleable; screen readers announce the dialog as a modal region. A correctly written React modal can match all of these — `react-aria` and `radix-ui` do — but the *native* baseline is correct out of the box, which is why shadcn/ui's Dialog wraps `&#x3C;dialog>` in 2026.


**Q6.** Explain why `&#x3C;h1>` through `&#x3C;h6>` should reflect document structure and not visual size, in a way a designer-becoming-developer would find compelling.


Hint
Style is a separate axis from structure.


**Answer:** The design intuition "I want this thing to be the biggest text on the page, so it should be an `&#x3C;h1>`" conflates two independent axes: **what the element means** (structure) and **how the element looks** (style). They are not the same. The visual size of an `&#x3C;h1>` is whatever you make it — `h1 { font-size: 1rem; font-weight: 400; }` is valid CSS and produces a normal-looking paragraph rendered by an `&#x3C;h1>` element. The *structural* meaning is invisible to a sighted user but is the entire interface for screen-reader users: they navigate by pressing `1` for `&#x3C;h1>`s, `2` for `&#x3C;h2>`s, and so on. They form a mental map of the document from the heading outline. If you make a card title visually large by using `&#x3C;h1>` instead of `&#x3C;h3>`, the screen-reader user gets a confused map: the page seems to start over at every card. The other half of the argument: with CSS you can re-skin styles freely; with HTML you cannot re-skin structure. Picking the right HTML element gives you visual freedom *and* structural correctness. Picking by visual weight gives you visual freedom and structural breakage. The designer's intuition is right that style and structure should both matter; the developer move is to set them with the right tools — CSS for one, HTML for the other.


### Application Problems


**Q1.** Lena is reviewing an LLM-generated newsletter signup form. The LLM produced:


```
function SignupForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  function validate() {
    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return false;
    }
    setError('');
    return true;
  }

  async function handleSubmit() {
    if (!validate()) return;
    await fetch('/api/signup', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  return (
    &#x3C;div className="signup-form">
      &#x3C;div className="title">Subscribe to Currents&#x3C;/div>
      &#x3C;div className="input-wrapper">
        &#x3C;div className="label">Email address&#x3C;/div>
        &#x3C;input
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="your@email.com"
        />
      &#x3C;/div>
      {error &#x26;&#x26; &#x3C;div className="error">{error}&#x3C;/div>}
      &#x3C;div className="button" onClick={handleSubmit}>Subscribe&#x3C;/div>
    &#x3C;/div>
  );
}
```


Rewrite this with semantic HTML, native validation, and progressive enhancement. The form should work with JavaScript disabled (submit to `/api/signup` directly), use a real `&#x3C;form>` and `&#x3C;button>`, and use the platform's `:invalid` pseudo-class to display errors without React state.


Hint
The browser already validates emails; the browser already submits forms. Lean on both.


**Answer:**


```
function SignupForm() {
  return (
    &#x3C;form action="/api/signup" method="post" className="signup-form">
      &#x3C;h2 className="signup-form__title">Subscribe to Currents&#x3C;/h2>

      &#x3C;label className="signup-form__field">
        &#x3C;span className="signup-form__label">Email address&#x3C;/span>
        &#x3C;input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="your@email.com"
        />
        &#x3C;span className="signup-form__error">Please enter a valid email.&#x3C;/span>
      &#x3C;/label>

      &#x3C;button type="submit">Subscribe&#x3C;/button>
    &#x3C;/form>
  );
}
```


```
@layer components {
  .signup-form {
    display: grid;
    gap: var(--space-3);
  }

  .signup-form__error {
    display: none;
    color: var(--color-error);
    font-size: 0.875rem;
  }

  .signup-form__field:has(:invalid:not(:placeholder-shown)) .signup-form__error {
    display: block;
  }

  .signup-form__field:has(:invalid:not(:placeholder-shown)) input {
    border-color: var(--color-error);
  }
}
```


What changed and why:


1. **`&#x3C;form action="/api/signup" method="post">`** — progressive enhancement. With JS disabled, the form still submits.
2. **`&#x3C;button type="submit">`** — keyboard activation, Enter to submit, native form submission.
3. **`&#x3C;label>` wrapping the field** — clicking the label focuses the input; screen readers announce the label.
4. **`type="email"` + `required`** — native validation runs on submit; the browser shows its own error UI.
5. **`autoComplete="email"`** — password managers and autofill work.
6. **`:has(:invalid:not(:placeholder-shown))`** — show the error only after the user has typed (placeholder still visible = empty); use `:invalid` to drive styling without React state. Zero `useState` for validation.
7. **No `onClick`-on-`&#x3C;div>`** — the button is a button; the form is a form.


This form is shorter, more accessible, more capable, and works without JavaScript. It is the kind of rewrite Lena does on every LLM-generated form she reviews at *Currents*, and it consistently halves the line count while doubling correctness.


**Q2.** Build a responsive podcast card with container queries that uses three breakpoints: stacked (&#x3C; 320 px), horizontal (320–500 px), horizontal-with-description (> 500 px). Provide the HTML and CSS, then demonstrate the same component working in three placements: a 280 px sidebar, a 420 px grid cell, and a 700 px hero, on the same desktop viewport.


Hint
The container declaration goes on the parent; the queries match its inline-size.


**Answer:**


```
&#x3C;div class="layout">
  &#x3C;aside class="sidebar">
    &#x3C;div class="podcast-card-container">
      &#x3C;article class="podcast-card">
        &#x3C;img src="ep142.jpg" alt="" width="144" height="144" loading="lazy" />
        &#x3C;div class="podcast-card__body">
          &#x3C;h3 class="podcast-card__title">Episode 142&#x3C;/h3>
          &#x3C;p class="podcast-card__description">The Real Cost of Tabs vs. Spaces&#x3C;/p>
        &#x3C;/div>
      &#x3C;/article>
    &#x3C;/div>
  &#x3C;/aside>

  &#x3C;main class="main">
    &#x3C;section class="hero">
      &#x3C;div class="podcast-card-container">
        &#x3C;article class="podcast-card">
          &#x3C;img src="ep142.jpg" alt="" width="144" height="144" />
          &#x3C;div class="podcast-card__body">
            &#x3C;h3 class="podcast-card__title">Episode 142&#x3C;/h3>
            &#x3C;p class="podcast-card__description">The Real Cost of Tabs vs. Spaces&#x3C;/p>
          &#x3C;/div>
        &#x3C;/article>
      &#x3C;/div>
    &#x3C;/section>

    &#x3C;section class="grid">
      &#x3C;div class="podcast-card-container">
        &#x3C;article class="podcast-card">
          &#x3C;img src="ep142.jpg" alt="" width="96" height="96" loading="lazy" />
          &#x3C;div class="podcast-card__body">
            &#x3C;h3 class="podcast-card__title">Episode 142&#x3C;/h3>
            &#x3C;p class="podcast-card__description">The Real Cost of Tabs vs. Spaces&#x3C;/p>
          &#x3C;/div>
        &#x3C;/article>
      &#x3C;/div>
    &#x3C;/section>
  &#x3C;/main>
&#x3C;/div>
```


```
@layer components {
  .layout {
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: var(--space-6);
  }

  .hero { /* implicit 100% of main */ }
  .grid { width: 420px; }

  .podcast-card-container {
    container-type: inline-size;
    container-name: card;
  }

  .podcast-card {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
    padding: var(--space-4);
    background: var(--color-card);
  }

  @container card (min-width: 320px) {
    .podcast-card {
      grid-template-columns: 96px 1fr;
    }
  }

  @container card (min-width: 500px) {
    .podcast-card {
      grid-template-columns: 144px 1fr;
    }
    .podcast-card__description {
      /* a wider description column in the hero */
    }
  }
}
```


What each placement renders:


- **Sidebar (280 px container)**: stacked layout. Image on top, text below.
- **Grid (420 px container)**: horizontal layout. 96 px image left, text right.
- **Hero (~900 px container, assuming a wide viewport)**: horizontal-with-description. 144 px image left, full description visible.


This is what Lena calls the "container-aware design system": every component is its own little responsive system, and pages compose them without re-engineering layouts per region. The same `&#x3C;article class="podcast-card">` template works in every position. This is the modern reuse story for design systems — the same code, used in different containers, naturally adapts.


**Q3.** AI sub-question. An LLM generated this CSS for a navigation bar:


```
.nav { display: flex; padding-left: 16px; padding-right: 16px; }
.nav-item { margin-left: 8px; }
.nav-item:first-child { margin-left: 0; }
.active { color: blue !important; }
```


Identify the 2026-anti-patterns and rewrite. The site needs to support both English (LTR) and Arabic (RTL) localizations.


Hint
Physical properties don't flip. `!important` is a smell. Sibling gaps have a better tool.


**Answer:** Five anti-patterns:


1. `padding-left` / `padding-right` are physical and won't flip for RTL.
2. `margin-left` on `.nav-item` is physical and won't flip for RTL.
3. Using `:first-child` to zero out the first item's margin is the old "gap" workaround; `gap` does it cleanly.
4. `!important` to win specificity is a code smell; use Cascade Layers.
5. Color `blue` is a literal; should reference a token.


The 2026 rewrite:


```
@layer components, state;

@layer components {
  .nav {
    display: flex;
    gap: var(--space-2);
    padding-inline: var(--space-4);
  }
}

@layer state {
  .nav-item.active {
    color: var(--color-brand-500);
  }
}
```


- `padding-inline` replaces `padding-left` + `padding-right`; flips automatically under RTL.
- `gap: var(--space-2)` replaces the margin-and-first-child trick.
- Cascade Layers solve the `!important` problem by declaring that `state` rules win over `components` rules — no specificity escalation.
- The token `--color-brand-500` is theme-able and consistent.


Now Arabic users get a correctly mirrored layout for free, the codebase doesn't ratchet up specificity for state overrides, and the design system controls colors centrally. This is the kind of structural rewrite that, multiplied across a stylesheet, replaces hundreds of lines of fight-the-cascade code with the platform's natural model. Lie-6 (CSS that doesn't scale) dies one rewrite at a time.


### Think Deeper


**Q1.** Defend (a) "Tailwind kills semantic HTML by encouraging div soup styled with utility classes"; (b) "Tailwind is fine; the issue is developer discipline, not the tool"; (c) "The Tailwind-vs-semantic-HTML debate is largely a category error — they exist on different axes." Use 2026 evidence.


**Discussion:** All three positions appear in 2026 discourse, sometimes from the same engineers in different moods.


(a) The semantic-HTML purist's case: Tailwind's marketing ("Rapidly build modern websites without ever leaving your HTML") subtly encourages reaching for utility classes on whatever element is at hand. The path of least resistance becomes `&#x3C;div class="...">` rather than `&#x3C;button>` or `&#x3C;nav>`. Lie-3 (Inaccessible markup) shows up frequently in AI-generated Tailwind because LLMs spam classes on divs. The discipline cost is real, especially in teams without seniors enforcing semantics.


(b) The Tailwind defender's case: Tailwind has nothing to say about which element you put the classes on. `&#x3C;button class="rounded bg-blue-500">Save&#x3C;/button>` is just as Tailwind-y as `&#x3C;div class="...">Save&#x3C;/div>`. The fault is the developer who picks the wrong element, not the framework that styled it. Plenty of accessible, semantically-rich apps are built in Tailwind (Linear, Vercel's own site, shadcn/ui's component library). The framework is neutral.


(c) The category-error view: Tailwind is a styling system; semantic HTML is a structural system. They are orthogonal. You can have semantic HTML with vanilla CSS, semantic HTML with Tailwind, div soup with vanilla CSS, or div soup with Tailwind. The conflation happens because Tailwind is so visible — utility classes are in your face — that it absorbs blame for adjacent failures.


The honest 2026 answer leans toward (c) with a side of (a). Tailwind is structurally neutral; it can host correct code or incorrect code with equal ease. But it does *facilitate* certain failure modes (especially the LLM-generated div soup), and teams that adopt it without explicit semantic-HTML discipline tend to drift toward incorrect markup. Position (b) understates this drift; position (a) overstates the framework's complicity. The senior engineer in 2026 uses Tailwind for what it's good at (rapid styling, design-system tokens, theme switching) and pairs it with discipline (lint rules forbidding `onClick` on non-button elements; component-library buttons; code review).


**Q2.** Defend (a) "The platform-CSS revival means CSS-in-JS is mostly obsolete"; (b) "CSS-in-JS still has a real role for component-scoped runtime theming"; (c) "The right answer is hybrid — Tailwind for static, CSS variables for theme, CSS-in-JS for genuinely runtime-dynamic styles." Anchor the argument in container queries, `:has()`, `@scope`, and CSS variables.


**Discussion:**


(a) The CSS-in-JS-is-dead case: the original motivations for CSS-in-JS — scoping (now solved by `@scope`, CSS Modules, or just careful naming), specificity wars (now solved by Cascade Layers), and dynamic values (now solved by CSS custom properties) — are all either solved or substantially mitigated by the platform. Performance arguments cut against CSS-in-JS: runtime style generation costs main-thread time; static CSS is parsed once. The major React-specific libraries (styled-components, emotion) have been losing share since 2022 in favor of Tailwind, CSS Modules, and CSS variables.


(b) The "still a role" case: when you have *genuinely* runtime-dynamic styling — colors derived from user data, animation values computed in JS, themes that respond to viewport conditions media queries cannot express — CSS-in-JS still wins because it can compute styles from JS values without re-injecting CSS variables and watching for invalidation. The class of problems is narrower than it was in 2020, but it is not zero. Some design systems (Stitches, vanilla-extract) compile to static CSS but offer the JS-style ergonomics, which is the middle ground.


(c) The hybrid case: every team should use the right tool per layer. Tailwind (or CSS Modules) for static utilities and component layout. CSS variables for theme tokens — by far the right place for theme switching, because variables propagate without code re-render. CSS-in-JS for the rare cases where genuinely runtime values must drive styling. This is what shadcn/ui actually does in 2026: most styling is Tailwind utilities; theme tokens are CSS variables; runtime overrides use the `style` prop.


The 2026 consensus has moved decisively toward (c). The major migration in 2023–2025 was from runtime CSS-in-JS (styled-components, emotion) to compile-time alternatives (vanilla-extract, panda-css) and to Tailwind. The remaining runtime CSS-in-JS code is increasingly seen as a specialized tool rather than a default. The argument matters because picking wrong has real cost: a CSS-in-JS-by-default codebase pays main-thread cost on every render; a Tailwind-by-default codebase pays compile-time cost once and ships faster. For new code in 2026, position (a) is too strong (CSS-in-JS isn't *dead*) and position (b) too weak (it's not just "still has a role" — it's a niche). Position (c) is honest.


**Q3.** You are reviewing a 2026 design system. The team has skipped logical properties (`margin-left`, not `margin-inline-start`), uses RGB hex colors (not OKLCH), declares zero Cascade Layers, and writes media queries (no container queries). The codebase compiles and ships. Defend (a) "this is technical debt that will demand a rewrite within 2–3 years"; (b) "this is fine — modern features are nice-to-have, not required"; (c) "this is fine for now but will become a problem only when specific business needs surface (i18n, theme switching, design-system reuse)." Use migration-cost reasoning.


**Discussion:**


(a) The debt-is-coming view: every missed-modern-feature is a hidden cost that compounds. Add an RTL language? Hundreds of rules must convert physical to logical. Add a dark mode? RGB hex doesn't compose well; designers will hand-tune every shade. Reuse a component in three regions? Media queries can't express the per-region difference. Add a new variant? Specificity wars get worse without layers. Each individual rewrite is small but they pile up; in 2 years you have a six-month project to modernize the stylesheet, and meanwhile new features ship more slowly. The right move is to modernize incrementally now while the codebase is small.


(b) The pragmatist's view: these features are nice but the product ships. Customers don't see Cascade Layers. The team can rewrite if and when business pressure arises. Premature investment in modern features is engineering vanity. Many successful 2026 products run on legacy CSS without significant complaint.


(c) The conditional view: the migration cost depends on what business needs surface. If the product never expands to RTL languages, logical properties are an irrelevant theoretical purity. If the product never themes, OKLCH and CSS variables are over-engineering. If components never get reused across regions, container queries are unused capability. The right migration plan is *contingent* on the product's trajectory: add the relevant modern feature when the relevant business need arrives, not before. The cost of incremental modernization-at-need is usually lower than the cost of speculative-modernization-now.


Split the question by horizon and (a) is closer to right than (c)'s comfortable "wait for the business need" framing admits. For *existing* code, (c) is correct: don't retrofit Cascade Layers across a working stylesheet just because they're modern. But for *new code* — which is the actual decision in front of any team — the debt-is-coming view holds. Logical properties cost zero to type (`margin-inline-start` is one extra hyphen); OKLCH is one CSS color function; container queries are a `@container` rule. The pragmatist's view in (b) — "ship the product, modernize if needed" — sounds reasonable until you watch a team try to add an RTL locale or a third theme to a codebase built on physical properties and hex colors. The cleanup is never as small as "do it at need" promised. The honest call: modern by default for every line of new CSS; refactor existing code only when you're already touching it. That stance reads as (a) for new work and (c) for legacy, and the rule writes itself.


The senior engineering judgment: build a "modern by default for new code, legacy for existing code, refactor on need" policy. This avoids the trap of (a) (rewrites that produce no user value) and (b) (codebases that ossify) and arrives at (c) (a living codebase that modernizes as it grows). Lena follows this policy at *Currents*: every new component uses logical properties, OKLCH tokens, and container queries; the old components get modernized only when she's already touching them for another reason.


## Chapter Summary


Modern HTML and CSS in 2026 are not a "second-class" stack waiting for React to do the real work. They are the foundation: semantic HTML carries accessibility, SEO, and progressive enhancement; modern CSS — Cascade Layers, container queries, `:has()`, `@scope`, View Transitions, `&#x3C;dialog>`, `popover`, OKLCH colors, and logical properties — provides component-scoped styling, parent-aware selectors, and platform-native interaction primitives that used to demand JavaScript libraries. The chapter showed how Lena's podcast card uses every one of these features in 50 lines of code, replacing what would have been hundreds of lines of `useEffect`, layout JavaScript, and ARIA polyfill in 2019.


Looking back: Chapter 1 established the wire and what the browser does with bytes; Chapter 2 added the structure and style those bytes produce. Together they are the *non-JS* baseline of the 2026 web. Looking forward: Chapter 3 adds TypeScript, the runtime type discipline that lets the rest of the book stand up; Part II (Ch 4–8) then introduces React, where you will return to semantic HTML on every component (the `&#x3C;button>` versus `&#x3C;div>` distinction from §2.1 reappears in every component review) and to the cascade on every styled element (Chapter 16's Tailwind 4 work assumes the layer architecture you saw in §2.2). The View Transitions and `:has()` patterns will resurface in Chapter 9's Next.js work and again in Chapter 16's CSS chapter.


Lie-3 (Inaccessible markup) and Lie-6 (CSS that doesn't scale) both made their first appearances in this chapter through worked examples. They will get their full treatment in Chapter 28 as part of the AI-Generated UI Review Checklist. Notice the pattern in the LLM-generated mistakes: the model produces 2018-era solutions because that is what dominates its training data. Recognizing the era-mismatch in AI output is a senior skill that compounds across every component review you'll do for the rest of your career.

© Socratopia — socratopia.app← PreviousHTTP, Browsers, and the Modern Web PlatformNext →JavaScript and TypeScript for the Web•*Before we jump to TypeScript in Chapter 3, want to try porting Lena's fifty-line podcast card into your own project and see if the platform really carries that much weight for you?

Download FreeSocratopia · No reading required · No language barrier