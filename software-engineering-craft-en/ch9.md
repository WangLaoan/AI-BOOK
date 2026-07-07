# Chapter 9: The 12 Refactorings That Pay for Themselves


Martin Fowler's *Refactoring* (1999, 2nd ed. 2018) catalogues over sixty refactorings. The book is excellent reference material; it is poor pedagogy for the working engineer in 2026 because the sixty are not equally useful. About a dozen pay for themselves so often that they should be reflexive; the other fifty are situational; many are niche.


This chapter teaches the twelve refactorings that, in our experience across many codebases, account for the majority of valuable real-world refactoring work. Each is taught with a real-shape before/after, the signal that should trigger it, and the AI-Layer note about what the agent can and cannot do.


Asher Goldman at Trellis applied all twelve in the first quarter of 2026. The cumulative effect on a particular subsystem: 3,200 lines of legacy code became 2,400 lines with the same behavior; the test suite became more robust (mutation score rose from 51% to 73%); the time to add a new feature in that subsystem dropped from days to hours. The investment was about three weeks of dedicated refactoring effort across the quarter; the payoff continued accruing for the rest of the year.


## 9.1 Refactoring 1: Extract Function


**Signal**: a function is more than 30-50 lines, or contains multiple comments separating logical sections, or has comments like `# now compute the discount` that read like function names.


**Before**:


```
def process_order(order, customer):
    # Validate the order
    if not order.items:
        raise InvalidOrderError("no items")
    if order.total &#x3C; 0:
        raise InvalidOrderError("negative total")
    for item in order.items:
        if item.quantity &#x3C;= 0:
            raise InvalidOrderError(f"invalid quantity for {item.sku}")

    # Compute discount
    discount = 0
    if customer.tier == 'enterprise':
        discount += 0.10
    if order.total > 1000:
        discount += 0.05
    if customer.is_grandfathered:
        discount += 0.03

    # Apply discount
    order.total = order.total * (1 - discount)

    # Save and notify
    save_order(order)
    notify_customer(customer, order)
```


**After**:


```
def process_order(order, customer):
    validate_order(order)
    discount = compute_discount(order, customer)
    order.total = order.total * (1 - discount)
    save_order(order)
    notify_customer(customer, order)

def validate_order(order):
    if not order.items:
        raise InvalidOrderError("no items")
    if order.total &#x3C; 0:
        raise InvalidOrderError("negative total")
    for item in order.items:
        if item.quantity &#x3C;= 0:
            raise InvalidOrderError(f"invalid quantity for {item.sku}")

def compute_discount(order, customer):
    discount = 0
    if customer.tier == 'enterprise':
        discount += 0.10
    if order.total > 1000:
        discount += 0.05
    if customer.is_grandfathered:
        discount += 0.03
    return discount
```


The benefit: `process_order` now reads as a list of steps, each named in domain language; the validation and discount logic are independently testable.


**AI-Layer**: AI agents perform Extract Function reliably. The risk is that the agent extracts too eagerly, producing many tiny functions that fragment readability. The human's judgment is needed for the *granularity*: when does extracting reduce clarity rather than improve it?


## 9.2 Refactoring 2: Inline Function


**Signal**: a function adds no semantic value beyond what its body would have. The function name and the body are basically the same, or the function is called only once and the call site is no clearer than the inlined body.


**Before**:


```
def is_premium_customer(customer):
    return customer.tier == 'enterprise'

def get_pricing(customer, product):
    if is_premium_customer(customer):
        return product.enterprise_price
    return product.standard_price
```


If `is_premium_customer` is called only from `get_pricing` and the function name does not clarify the call site:


**After**:


```
def get_pricing(customer, product):
    if customer.tier == 'enterprise':
        return product.enterprise_price
    return product.standard_price
```


The benefit: one less function to read; the condition is now visible inline.


This refactoring is the inverse of Extract Function. The point is *direction*: Extract Function consolidates repeated logic into a named unit; Inline Function un-wraps a unit that did not earn its name.


**AI-Layer**: AI agents perform Inline Function safely when the function has one caller. They are less reliable when the function has multiple callers; inlining changes the codebase shape in ways the agent may not fully consider.


## 9.3 Refactoring 3: Rename


**Signal**: a name is misleading, generic, or out of date. Common offenders: `data`, `info`, `process`, `handle`, `manager`, `helper`. Less common but more dangerous: a name that was accurate when written and is now wrong because the surrounding code evolved.


**Before**:


```
def process(data):
    """Apply tax to the order total."""
    return data * 0.08
```


**After**:


```
def apply_tax(amount):
    return amount * 0.08
```


The benefit: the function's purpose is now visible at the call site; the parameter name matches what is actually passed.


Rename is the most underrated refactoring. Chapter 18 (Naming as Design) is dedicated to it. In this chapter, the point is mechanical: in 2026 with rename tools in every IDE and most agents, the operation is cheap and the value is high.


**AI-Layer**: AI agents perform Rename safely when the rename is purely mechanical (a function or variable in a single language). They fail when the name is also encoded outside the codebase (in serialized formats, in external configuration, in the database schema). The human's job is to scope the rename: code-only is safe; cross-system requires more care.


## 9.4 Refactoring 4: Move


**Signal**: a function is in the wrong file or module. It uses more of another module's data than of its current module's. It belongs conceptually to a different domain.


**Before** (in `src/orders.py`):


```
def is_customer_eligible_for_discount(customer):
    if customer.tier == 'enterprise':
        return True
    if customer.is_grandfathered:
        return True
    return False
```


The function takes only a `customer`; it uses nothing from `orders`. It belongs in `customers.py`.


**After** (in `src/customers.py`):


```
def is_eligible_for_discount(customer):
    if customer.tier == 'enterprise':
        return True
    if customer.is_grandfathered:
        return True
    return False
```


The benefit: the function is now near related code; future readers find it where they look for customer logic.


**AI-Layer**: AI agents perform Move reliably for function-level moves within a language. Cross-module moves with import updates are usually handled correctly; cross-language moves (e.g. Python helper to a Rust crate) require human direction.


## 9.5 Refactoring 5: Replace Conditional with Polymorphism


**Signal**: a long chain of conditionals (`if/elif/else` or `switch`) on a type tag, with the same chain repeated in multiple places.


**Before**:


```
def compute_shipping_cost(order):
    if order.shipping_type == 'standard':
        return 5.99
    elif order.shipping_type == 'express':
        return 14.99
    elif order.shipping_type == 'overnight':
        return 29.99
    elif order.shipping_type == 'free':
        return 0
    raise ValueError(f"Unknown shipping type: {order.shipping_type}")

def get_shipping_label(order):
    if order.shipping_type == 'standard':
        return "Standard (5-7 business days)"
    elif order.shipping_type == 'express':
        return "Express (2-3 business days)"
    # ... and so on
```


**After**:


```
class ShippingType(Protocol):
    def cost(self) -> float: ...
    def label(self) -> str: ...

class StandardShipping:
    def cost(self): return 5.99
    def label(self): return "Standard (5-7 business days)"

class ExpressShipping:
    def cost(self): return 14.99
    def label(self): return "Express (2-3 business days)"

# ... and so on
```


The benefit: the conditional logic is replaced by polymorphism; adding a new shipping type means adding one class, not modifying every conditional.


This refactoring is often over-applied (Chapter 13). The signal is *the same chain repeated in many places*; one isolated conditional may not need polymorphism. The trade-off is added abstraction for added flexibility; weigh by how often the chain repeats.


**AI-Layer**: AI agents perform this refactoring competently but tend to over-eagerly apply it. The human's judgment is needed: is the chain repeated enough to justify the abstraction?


## 9.6 Refactoring 6: Replace Magic Number with Constant


**Signal**: a literal value appears in code with no obvious meaning. The reader has to guess what `0.08` or `1024` represents.


**Before**:


```
def calculate_total(subtotal):
    return subtotal * 1.08

def is_file_too_large(path):
    return os.path.getsize(path) > 1024 * 1024 * 10
```


**After**:


```
SALES_TAX_RATE = 0.08
MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024

def calculate_total(subtotal):
    return subtotal * (1 + SALES_TAX_RATE)

def is_file_too_large(path):
    return os.path.getsize(path) > MAX_UPLOAD_SIZE_BYTES
```


The benefit: the meaning is named at the place where it lives; future maintainers can find and update the constant in one place.


A subtlety: not every literal needs a constant. `0` and `1` rarely need names; `len(items) > 0` does not need `MIN_ITEMS_FOR_PROCESSING = 1`. The signal is *unexplained*; if the meaning is obvious, leave the literal.


**AI-Layer**: AI agents are excellent at this refactoring and tend to apply it too eagerly. The human's judgment is needed for the *naming*: a poorly-named constant is worse than a magic number, because it suggests a meaning that may be wrong.


## 9.7 Refactoring 7: Extract Class


**Signal**: a class has too many responsibilities. Its methods divide into clear sub-groups, with each sub-group using a different subset of the class's fields.


**Before**:


```
class Customer:
    def __init__(self, id, name, email, address_line1, address_line2,
                 city, state, postal_code, country):
        self.id = id
        self.name = name
        self.email = email
        self.address_line1 = address_line1
        self.address_line2 = address_line2
        self.city = city
        self.state = state
        self.postal_code = postal_code
        self.country = country

    def get_full_address(self):
        return f"{self.address_line1}\n{self.address_line2}\n{self.city}, {self.state} {self.postal_code}\n{self.country}"

    def is_us_address(self):
        return self.country == 'US'

    def get_display_name(self):
        return self.name

    def is_email_verified(self):
        return self.email_verified  # assume this field exists
```


**After**:


```
class Address:
    def __init__(self, line1, line2, city, state, postal_code, country):
        self.line1 = line1
        self.line2 = line2
        self.city = city
        self.state = state
        self.postal_code = postal_code
        self.country = country
    def get_full(self):
        return f"{self.line1}\n{self.line2}\n{self.city}, {self.state} {self.postal_code}\n{self.country}"
    def is_us(self):
        return self.country == 'US'

class Customer:
    def __init__(self, id, name, email, address):
        self.id = id
        self.name = name
        self.email = email
        self.address = address
    def get_display_name(self):
        return self.name
    def is_email_verified(self):
        return self.email_verified
```


The benefit: each class has focused responsibilities; addresses can be tested and changed independently of customer identity.


**AI-Layer**: AI agents extract classes when prompted but rarely identify the opportunity unprompted. The human spots the cohesion problem; the agent executes the mechanical split.


### A note on the remaining five


You have now seen seven refactorings in detail. The remaining five (§§9.8-9.12) follow the same Signal / Before / After / AI-Layer structure but are presented more tightly: the discipline of the format is the same; the prose around each does not need to be. Read them at speed; the patterns are the point, not the example chrome around them.


## 9.8 Refactoring 8: Replace Inheritance with Composition


**Signal**: a class inherits to share implementation, not because it *is-a* the parent. Symptoms: methods inherited but unused, methods overridden to do nothing, multiple inheritance with no clear hierarchy.


**Before / After**:


```
# Before: Robot is-not-an Animal but inherits to share eat/sleep stubs
class Animal:
    def eat(self): pass
    def sleep(self): pass
class Dog(Animal):
    def bark(self): pass
class Robot(Animal):
    def beep(self): pass
    def eat(self): pass     # overridden to do nothing
    def sleep(self): pass   # overridden to do nothing

# After: composition via has-a (no inheritance)
@dataclass
class Mortal:
    def eat(self): pass
    def sleep(self): pass
@dataclass
class Dog:
    mortal: Mortal
    def bark(self): pass
@dataclass
class Robot:
    def beep(self): pass    # Robot doesn't compose Mortal; it isn't one
```


Has-a beats is-a when the relationship is implementation-sharing. Inheritance for shared implementation is a Chapter 13 anti-pattern; this refactoring is the fix.


**AI-Layer**: agents reach for inheritance because tutorial code teaches it; CLAUDE.md should prefer composition explicitly.


## 9.9 Refactoring 9: Introduce Parameter Object


**Signal**: 5+ parameters with conceptual groupings inside them.


**Before / After**:


```
# Before: wall of parameters
def create_order(customer_id, item_skus, item_quantities, shipping_line1,
                 shipping_line2, shipping_city, shipping_state, shipping_postal,
                 shipping_country, payment_method, payment_token, billing_address):
    ...

# After: parameter object groups by concept
@dataclass
class Address:
    line1: str; line2: str; city: str; state: str; postal_code: str; country: str
@dataclass
class Payment:
    method: str; token: str
@dataclass
class OrderRequest:
    customer_id: str
    items: list[OrderItem]
    shipping_address: Address
    payment: Payment
    billing_address: Address

def create_order(request: OrderRequest): ...
```


The signature stops growing; each grouping becomes a named domain concept reusable elsewhere.


**AI-Layer**: agents over-apply this; a 3-parameter function does not need a wrapper. Threshold is roughly 5–7 parameters or 2–3 grouped concepts.


## 9.10 Refactoring 10: Replace Loop with Pipeline


**Signal**: a loop builds a list by filtering and transforming, with intermediate accumulators.


**Before / After**:


```
# Before
def get_active_enterprise_emails(customers):
    result = []
    for c in customers:
        if c.tier == 'enterprise' and c.is_active and c.email:
            result.append(c.email.lower())
    return result

# After (Python comprehension)
def get_active_enterprise_emails(customers):
    return [c.email.lower() for c in customers
            if c.tier == 'enterprise' and c.is_active and c.email]
```


```
// After (TypeScript)
const getActiveEnterpriseEmails = (customers) =>
  customers
    .filter(c => c.tier === 'enterprise' &#x26;&#x26; c.isActive &#x26;&#x26; c.email)
    .map(c => c.email.toLowerCase());
```


The declarative pipeline reads as the data flow itself. Language-dependent: pipelines fit Python/JS/Rust/Scala; older C and embedded environments may stay with the loop form.


**AI-Layer**: agents produce the pipeline form by default; no special prompting needed.


## 9.11 Refactoring 11: Combine Functions into Class


**Signal**: multiple functions take the same data and operate on it in related ways. The data threads through a chain of functions; a class would co-locate it.


**Before / After**:


```
# Before: data passed through standalone functions
def parse_csv(text): ...
def filter_csv(rows, column, value): ...
def csv_to_json(rows): ...

rows = parse_csv(text)
rows = filter_csv(rows, 'region', 'EU')
result = csv_to_json(rows)

# After: methods on a class, chainable
class CsvProcessor:
    def __init__(self, text):
        self._rows = [r.split(',') for r in text.split('\n')]
    def filter(self, column, value):
        header, *data = self._rows
        idx = header.index(column)
        self._rows = [header] + [r for r in data if r[idx] == value]
        return self
    def to_json(self):
        header, *data = self._rows
        return [dict(zip(header, r)) for r in data]

result = CsvProcessor(text).filter('region', 'EU').to_json()
```


Data and operations co-locate; intermediate variables disappear. **Watch out**: if the operations are *unrelated*, the class is artificial. The signal is *related operations on shared data*.


**AI-Layer**: agents apply this when prompted but rarely identify the opportunity. Human spots the cohesion; agent does the split.


## 9.12 Refactoring 12: Decompose Conditional


**Signal**: the *what* (condition) and the *how* (branch action) are tangled together; the reader must understand both at once.


**Before / After**:


```
# Before: condition logic + branch logic mixed
def schedule_refund(order, current_date):
    if (order.status == 'completed' and
        (current_date - order.completed_at).days &#x3C; 30 and
        not order.has_been_refunded and
        order.payment_method != 'gift_card'):
        refund = order.total - (order.partial_refund_amount or 0)
        if order.customer.tier != 'enterprise':
            refund = refund * 0.95
        return process_refund(order, refund)
    return None

# After: named predicate, named action
def schedule_refund(order, current_date):
    if not is_eligible_for_refund(order, current_date):
        return None
    return process_refund(order, compute_refund_amount(order))

def is_eligible_for_refund(order, current_date):
    return (order.status == 'completed'
            and (current_date - order.completed_at).days &#x3C; 30
            and not order.has_been_refunded
            and order.payment_method != 'gift_card')

def compute_refund_amount(order):
    base = order.total - (order.partial_refund_amount or 0)
    return base * 0.95 if order.customer.tier != 'enterprise' else base
```


Condition and action each get a name; both are testable independently; `schedule_refund` becomes a clean three-step process.


**AI-Layer**: agents apply this well. Risk: over-decomposition; a simple `if x > 0` does not need a named predicate.


## 9.13 Applying the twelve as a discipline


The twelve refactorings form a working engineer's reflex set. After a few months of deliberate practice, you apply them without thinking: you see the signal, you apply the refactoring, you run the tests, you commit.


### The deliberate-practice phase


For the first two-three months of practicing the twelve:


1. **Keep a paper or note of the twelve.** Refer to it during refactoring sessions.
2. **For each PR you open**, ask: which of the twelve could apply to the code I changed? Apply at least one if applicable; commit it as a separate refactoring commit.
3. **In code review**, suggest one of the twelve to authors. Be specific: "Consider Extract Function on the validation block."
4. **In your notebook (Chapter 2)**, record interesting applications: the signal, the refactoring, the result.


After two-three months, the list moves from your paper into your head, and the practice becomes reflexive.


### The AI-Layer pattern


For each refactoring, the AI-Layer note specified what AI does well and what humans must direct. The general pattern:


- **AI excels at mechanical execution.** Once the refactoring is identified, the AI applies it across many sites quickly. Renames, extracts, inlines, moves at the file level: all fast.
- **AI is unreliable at identifying when the refactoring applies.** The signal recognition is human work; the agent rarely says "this code has the X smell, you should apply Y."
- **AI is unreliable at granularity.** The agent tends to over-apply Extract Function (producing many tiny functions) and Replace Conditional with Polymorphism (producing many small classes). The human's judgment is needed for the granularity.


The 2026 workflow: human identifies, AI executes, human reviews. This is faster than humans doing both ends and safer than letting AI do both.


## 9.14 Exercises


### Concept Check


**Q1.** Reading a 180-line file `csv_utils.py`, you find:


- one function `process_csv(text)` that internally has three labeled sections (`# parse`, `# validate`, `# transform`) totalling 95 lines;
- five top-level functions `parse_csv_rows`, `find_csv_column`, `filter_csv_by_value`, `csv_to_json`, `validate_csv_schema` that each take a `rows: list[list[str]]` argument and operate on it differently.


Which of the twelve refactorings would you apply to each, and in what order? Why?


Hint
One pattern is *cohesion within a single function* (extraction); the other is *cohesion across functions that share data* (combination).


**Answer:**


- For `process_csv(text)`: apply **Extract Function** (Refactoring 1). The three labeled sections are candidates that already name themselves. Pull each out as `_parse_csv`, `_validate_csv`, `_transform_csv`. After extraction, `process_csv` reads as a three-step pipeline; each helper is independently testable.
- For the five top-level functions all taking `rows`: apply **Combine Functions into Class** (Refactoring 11). The shared `rows` data threading through five separate functions is the signal. Wrap in a `CsvProcessor` class that owns the rows; methods become `parse`, `find_column`, `filter_by`, `to_json`, `validate_schema`. Calls become chainable: `CsvProcessor(text).filter_by('region', 'EU').to_json()`.


Order matters: do **Combine first**, then **Extract within each method as needed**. The Combine surfaces the shared concept (`CsvProcessor`); methods then become natural homes for extracted helpers. Doing Extract first on the five functions before Combining produces a mess of orphan helpers; Combining first organizes them.


The deeper point: the two refactorings address *different cohesion problems*. Extract solves cohesion *within* a single function (sections that should be named). Combine solves cohesion *across* functions (shared data that wants a home). When a file has both problems; as this one does; they compose, not compete.


**Q2.** Replace Conditional with Polymorphism is often over-applied. When is it the wrong choice?


Hint
§9.5's "added abstraction for added flexibility" trade-off.


**Answer:** It is the wrong choice when: (a) the conditional appears in only one place (no repetition to consolidate); (b) the cases are stable and unlikely to grow (no need to enable extension); (c) the case logic is small and the polymorphism adds more boilerplate than it removes; (d) the language has good alternative constructs (sum types, pattern matching, lookup tables) that fit the problem better.


A common 2026 alternative is a lookup table: `SHIPPING_COSTS = {'standard': 5.99, 'express': 14.99, ...}` is shorter than a polymorphic class hierarchy and clearer for purely data-driven cases. Polymorphism is appropriate when each case has *behavior* that varies, not just data. Conflating the two is the over-application failure mode.


**Q3.** Inline Function is the inverse of Extract Function. When would you inline a function that someone else extracted?


Hint
Extraction is justified when the name adds clarity; inlining is justified when the name does not.


**Answer:** Inline when: (a) the extracted function is called only once and the call site is no clearer than the inlined body; (b) the function's name is misleading (the body does more or less than the name suggests); (c) the function's body is shorter than its declaration overhead (a one-line function named with three words may not earn its weight); (d) the function's existence implies a stable abstraction that has not materialized (e.g. a function named `applyDiscount` that does one thing and is only called once).


The discipline is to ask whether the function-as-a-name *adds information*. If the name is a synonym for the body's mechanics, the function is fog; inline it. If the name introduces a domain concept that the call site cannot express without it, keep the function.


**Q4.** Your team has a 4-year-old codebase. You are reviewing a PR that fixes a bug in a function called `process(data)` and includes 25 changed lines plus 14 new test cases. The reviewer comments: "Nice fix. While you're here, would you also rename `process` to `compute_eligibility_score`? You'll need IDE help to update the 87 call sites, but it's two minutes of mechanical work." The PR author replies: "That's scope creep, and renames are cosmetic; let's do that in a separate PR if we ever need to." Who is right? What is the *quantitative* case for or against the rename being part of this PR?


Hint
A name is read many more times than it is written. Multiply across the codebase's lifetime.


**Answer:** The reviewer is right; the author is undervaluing the rename in a specific way that is easy to fall into.


The quantitative case: the function is called 87 times. Every reader of every one of those 87 sites pays a small cognitive tax to translate "`process(data)`" into "what does this actually compute?" Suppose the tax is 3 seconds per read for someone familiar with the codebase, and 15 seconds for a new engineer who has to follow the function definition to confirm what it does. Suppose the codebase will exist for 3 more years with 6 engineers averaging 2 reads of any given call site per year. That is `87 × 6 × 2 × 3 = 3,132 seconds` ≈ **52 minutes of cumulative reader tax** in the optimistic case (familiar readers only). Add new-engineer reads and the number climbs to several hours.


The cost of the rename today: ~2 minutes of mechanical work plus 5 minutes of review.


The author's "scope creep" framing misses that this *is* a Boy Scout Rule case (Chapter 20): a small improvement on code you are already touching, aligned with the substantive change. It would be scope creep only if it were a *large* refactor or *unrelated* to the function the PR is fixing. Renaming a function whose bug you are fixing, while you have the IDE tools open and the test suite green, is the canonical Boy Scout improvement.


The author's "renames are cosmetic" framing is wrong in the deeper sense: names are read more than they are written. The asymmetry between writer-cost and reader-cost is what makes naming the most underrated refactoring. Chapter 18 develops this in detail; the reviewer in this scenario is applying it correctly.


A defensible compromise: the rename can be a separate commit *within the same PR*; atomic, separately revertable, but landing together with the fix. Best of both arguments.


### Application Problems


**Q5.** Identify three places in your codebase where Extract Function would improve clarity. For each, propose the function name and the boundaries of the extraction.


Hint
Look for functions with comment-separated sections or functions over 50 lines.


**Answer:** This is an open exercise. Common findings:


- A function with comments like `# Step 1: validate`, `# Step 2: process`, `# Step 3: save`. Each comment is a candidate function name. Extract three functions.
- A function with a 20-line nested loop that computes a derived value. The loop is a candidate for extraction into a function whose name describes the computation.
- A long error-handling block at the end of a function. The error logic can often be extracted into a `_handle_X_error` helper, leaving the happy path clean.


For each, the proposed boundary is the smallest enclosing block that has a coherent purpose; the name is the purpose stated as an imperative verb phrase.


**Q6.** Take a class in your codebase that takes more than 5 parameters in its constructor. Apply Introduce Parameter Object. Show the before and after, and discuss whether the change improves readability.


Hint
The parameter object should group logically; arbitrary grouping is worse than no grouping.


**Answer:** This is an open exercise. Common pattern: a class `Order` with constructor parameters `customer_id, item_skus, item_quantities, shipping_..., billing_..., payment_..., ...` (many parameters). The natural groupings are: items (a list of `OrderItem` with sku+quantity), shipping address, billing address, payment. After applying Introduce Parameter Object, the constructor takes four parameters: `customer_id, items, shipping_address, billing_address, payment` (five). The reader sees five concepts instead of a wall of parameters.


The readability improvement is real when the groupings are *natural* (the parameters truly belong together in a domain sense). It is artificial when the groupings are arbitrary (random pairs of parameters wrapped in a struct named `Bundle1`). The discipline is to find the natural groupings; if they are not natural, do not force the refactor.


**Q7.** Use an AI agent to apply Extract Function to a long function in your codebase. Review the result. Did the agent choose good function names? Good boundaries? Did it over-extract?


Hint
The most common failure mode is over-extraction: many three-line functions that fragment readability.


**Answer:** This is an open exercise. Common findings: the agent extracts boundaries that mostly match what a human would extract, with one or two over-extractions (a single comparison turned into a two-line function); the agent's chosen names are sometimes generic (`processStep1`, `processStep2`) when the human would name in domain terms (`validateInputs`, `applyDiscount`).


The fix is interactive: ask the agent to rename the generic functions in domain terms; ask the agent to inline the smallest extractions. The total cycle is fast; the result is a cleaner refactor than either human-alone or agent-alone would produce.


### Think Deeper


**Q8.** Defend or refute: "In 2026, AI agents make refactoring so cheap that engineers should apply the twelve refactorings as aggressively as possible." What is the cost of aggressive refactoring?


**Discussion:** For: AI makes the mechanical part of refactoring nearly free; the bottleneck moves to identification and judgment, both of which improve with practice; aggressive refactoring produces a cleaner codebase that compounds in maintainability.


Against: aggressive refactoring without judgment produces *change for change's sake*; each refactor has a review cost, a merge-conflict cost for adjacent in-flight branches, and a risk cost (even with tests). The total cost of refactoring is not zero; it includes the human review and the system-wide ripple. AI-driven aggressive refactoring can flood the team with PRs that overwhelm review capacity.


The synthesis: refactor as the codebase guides you, not as a deliberate program separate from the work. Apply the twelve when you touch code anyway; do not schedule "refactoring sprints" of pure refactoring. The Boy Scout Rule (Chapter 20) is the principled version: leave the code a little better than you found it, on each PR, without making refactoring the whole point.


**Q9.** The chapter argues for twelve refactorings as the working engineer's reflex set. Are there refactorings outside the twelve that you would add for your specific codebase? Are there twelve that you would demote?


**Discussion:** Codebase-specific candidates that might be added in 2026:


- **Replace Class with Module Functions** (especially in Rust, Go, Python contexts where idiomatic code is module-level functions, not classes).
- **Introduce Result Type** (in TypeScript or Python, replacing `throw`/`raise` with explicit `Result&#x3C;T, E>` types).
- **Extract Type Alias** (in TypeScript, where complex types repeat).
- **Replace Mock with Fake** (per Chapter 7, in codebases migrating away from mock-heavy tests).


Codebase-specific candidates that might be demoted:


- **Combine Functions into Class** (if the codebase is functional-first; the natural unit is functions, not classes).
- **Replace Conditional with Polymorphism** (if the codebase uses sum types or pattern matching idiomatically; polymorphism is the wrong tool).


The general lesson: the twelve is a starting set, not a fixed set. Adopt them, practice them, then adjust for your codebase's idiom. The discipline of *knowing your reflex set* is the durable skill; the specific list is the codebase-specific instance.


## Chapter Summary


The twelve refactorings (§§9.1-9.12) are the working engineer's reflex set: Extract Function, Inline Function, Rename, Move, Replace Conditional with Polymorphism, Replace Magic Number with Constant, Extract Class, Replace Inheritance with Composition, Introduce Parameter Object, Replace Loop with Pipeline, Combine Functions into Class, Decompose Conditional. Each has a signal that triggers it, a mechanical execution, and an AI-Layer note about what AI does well and what humans must direct.


The deliberate-practice phase (§9.13) of three months turns the list from paper into reflex. After the phase, the engineer applies the refactorings as they touch the code; the codebase compounds in maintainability without scheduled refactoring sprints.


The AI-Layer pattern across the twelve: AI excels at mechanical execution but is unreliable at identifying when refactoring applies and at granularity. The 2026 workflow is human identifies, AI executes, human reviews. This is the pattern that scales the discipline without losing judgment.


Chapter 10 takes the next step: refactoring under test. The twelve refactorings are safe to apply only when the test suite catches regressions; without tests, refactoring is rewriting with risk. The chapter develops the characterization-test pattern for legacy code (where tests are absent) and the safety-net story that makes the twelve usable at scale.


### Three Takeaways


1. **Keep Appendix B's pocket reference visible for three months.** Tape it next to your monitor. Look for the signals during every PR; apply the matching move; commit it separately. The list moves from paper into your reflexes by month three.
2. **On every PR you open, apply at least one of the twelve to adjacent code.** Boy-Scout-Rule scale (Chapter 20), not a separate refactor PR. Three extracted helpers and a magic-number-to-constant compounds across a year of PRs.
3. **When you ask an agent to refactor, name the specific move and the lines.** "Apply Extract Function on lines 45–72; name the helper `compute_proration_for_partial_refund`. Do not modify other files." Vague prompts produce vague refactors; named moves produce reliable ones.

© Socratopia — socratopia.app← PreviousTDD vs Test-After — The Honest DebateNext →Refactoring Under Test — The Safety Net Story•*Tape the appendix pocket reference next to your monitor for three months and apply at least one of the twelve to adjacent code on every PR you open — Boy-Scout-Rule scale, not a separate refactor PR. By month three the list moves from paper into reflex. Want to run that three months together?

Download FreeSocratopia · No reading required · No language barrier