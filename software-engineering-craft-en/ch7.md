# Chapter 7: Test Doubles + The Repository Pattern


A senior engineer at Trellis spent a full day fixing tests after a small refactor. The refactor extracted a function `validate_customer(c)` from `OrderService.place_order(order, customer)` into a separate `CustomerValidator` class. Behavior unchanged; six lines moved. The downstream cost: 47 test files referenced `OrderService` with mocks that asserted specific calls to internal validation logic. Every one of those tests broke because the mock expectations now did not match. The fix was mechanical but required touching every test individually.


That afternoon, the same engineer made a comparable refactor on a different module that used a fake repository instead of mocks. The same six-line extraction. Number of broken tests: zero. The fakes did not care about internal call structure; they cared about behavior. The behavior was unchanged, so the tests were unchanged.


This chapter is about the spectrum of test doubles, the Repository pattern as the doubles-enabler, and the design choice that determines whether your tests are brittle or robust. The AI-Layer angle is that LLMs over-mock by default; the pattern of fakes-over-mocks is one of the highest-leverage corrections you can make to AI-generated test code.


## 7.1 The test-double taxonomy


Gerard Meszaros, in *xUnit Test Patterns*, distinguished five kinds of test double. The vocabulary remains useful in 2026.


### Definition: Test Double


A test double is an object that substitutes for a dependency during testing. The five kinds vary in how richly they simulate the real dependency: a dummy passes through without behavior, a stub returns canned answers, a fake has working logic but with shortcuts, a spy records interactions, and a mock has pre-programmed expectations and verifies them.


### Dummy


A dummy is an object passed where one is required but never used. It exists to satisfy a type signature.


```
class DummyLogger:
    def info(self, msg): pass
    def warn(self, msg): pass
    def error(self, msg): pass
```


Used when the function under test takes a dependency it does not exercise in the test path. Dummy logging objects, dummy authentication providers in tests that bypass auth.


### Stub


A stub returns canned answers, with no behavior beyond returning the predetermined values.


```
class StubCustomerRepo:
    def find(self, customer_id):
        return Customer(id=customer_id, name='Test', region='US')
```


Used when the function under test needs a specific input from a dependency and you do not care how the dependency works internally. Stubs are simple, predictable, and broadly safe.


### Fake


A fake has working logic, but with shortcuts that make it inappropriate for production. The canonical fake is the in-memory database: it behaves like a real database for most operations, but stores data in a dictionary instead of on disk.


```
class FakeCustomerRepo:
    def __init__(self):
        self._customers = {}
    def find(self, customer_id):
        return self._customers.get(customer_id)
    def save(self, customer):
        self._customers[customer.id] = customer
```


Used when the function under test uses the dependency in non-trivial ways: multiple calls, persistence-then-retrieval, queries with filters. Fakes are more expressive than stubs and more robust than mocks.


### Spy


A spy records the interactions that occurred so the test can assert on them after the fact.


```
class SpyEmailSender:
    def __init__(self):
        self.sent = []
    def send(self, to, subject, body):
        self.sent.append({'to': to, 'subject': subject, 'body': body})

# In the test:
spy = SpyEmailSender()
order_service = OrderService(email_sender=spy)
order_service.place_order(order)
assert len(spy.sent) == 1
assert spy.sent[0]['to'] == order.customer.email
```


Used when the interaction itself is the behavior being tested (an email is sent, an audit log is written, a queue is enqueued). Spies are passive recorders; they do not pre-program behavior.


### Mock


A mock is a stub plus expectations: it returns canned answers *and* verifies that specific calls were made.


```
mock_repo = Mock(CustomerRepo)
mock_repo.find.return_value = Customer(id=1)
mock_repo.find.assert_called_with(1)  # the test fails if find was not called with 1
```


Used when the test must verify specific interaction patterns. Mocks are powerful but brittle: they encode internal call structure into the test, and any refactor that changes the structure breaks the test even if behavior is preserved.


## 7.2 When each double is right


The five doubles are not equally good for all situations. The discipline is choosing the right level of sophistication for the test at hand.


### Prefer fakes for stateful dependencies


If the dependency has state that the function under test reads and writes (a database, a cache, a queue), a fake is usually the right choice. Stubs miss the read-after-write behavior; mocks force you to specify the call structure, which is brittle.


### Prefer stubs for simple inputs


If the function only needs a specific return value from a dependency, a stub is enough. Adding state to the stub is over-engineering.


### Prefer spies for behavior verification


If the test is *about* whether a specific side effect occurred (email sent, log written, event published), a spy lets you assert on the effect after the fact, without coupling the test to the internal call structure.


### Use mocks sparingly


Mocks are appropriate when: (a) the dependency cannot be easily faked (a vendor SDK with opaque internals), (b) the test is *specifically* about the call structure (e.g. a circuit-breaker test that verifies retries happen the expected number of times), (c) the behavior under test is the *interaction protocol* with the dependency rather than the resulting state.


Outside these cases, mocks tend to over-specify and produce brittle tests.


### Common Misconception


A common misconception is "mocks are best practice because they isolate the unit." The mistake is conflating *isolation* with *over-specification*. A test that uses a fake is also isolated (the test does not touch the real database), and the fake does not encode internal call structure into the test. The misconception arises because mocks are easier to set up at first (one line of `Mock()` versus a few lines of fake class), so they become the default; the cost shows up at refactor time.


## 7.3 The Repository pattern


The Repository pattern is the design choice that makes fakes ergonomic. A repository is an object that abstracts data access for a specific entity type, providing methods to find, save, and query.


### Definition: Repository


A Repository is an object that abstracts the storage of a domain entity behind a finite interface (typically `find`, `save`, `delete`, and a small set of queries). Application code depends on the Repository interface, not on the specific storage technology. The Repository can be swapped: a SQL implementation in production, an in-memory implementation in tests.


In plain language: the Repository is a one-place definition of *how this entity is stored*, with a typed interface that the rest of the application calls. Direct database access from business logic is avoided; everything goes through the Repository.


### A worked example


```
from typing import Protocol, Optional

class CustomerRepository(Protocol):
    def find(self, customer_id: str) -> Optional[Customer]: ...
    def save(self, customer: Customer) -> None: ...
    def find_by_region(self, region: str) -> list[Customer]: ...

# Production
class SqlCustomerRepository:
    def __init__(self, db_pool): self._pool = db_pool
    def find(self, customer_id):
        with self._pool.connection() as conn:
            row = conn.execute('SELECT * FROM customers WHERE id = %s', (customer_id,)).fetchone()
            return row_to_customer(row) if row else None
    # ...

# Test
class InMemoryCustomerRepository:
    def __init__(self): self._customers = {}
    def find(self, customer_id):
        return self._customers.get(customer_id)
    def save(self, customer):
        self._customers[customer.id] = customer
    def find_by_region(self, region):
        return [c for c in self._customers.values() if c.region == region]

# Application code uses the protocol
class OrderService:
    def __init__(self, customer_repo: CustomerRepository, ...):
        self._customers = customer_repo
    def place_order(self, order):
        customer = self._customers.find(order.customer_id)
        # ...
```


Tests of `OrderService` construct it with `InMemoryCustomerRepository`. The tests never touch a database. The tests do not encode the SQL queries. A refactor of the SQL implementation does not break any test. A refactor of `OrderService` is verified against realistic Customer storage behavior, not against a `Mock()` whose specification may have drifted from reality.


### Why Repository instead of an ORM directly


ORMs (SQLAlchemy, Drizzle, Prisma, Diesel) provide their own object-oriented interface to the database. So one could argue the ORM *is* the Repository. The argument has merit; many small teams skip the explicit Repository layer and call the ORM directly from business logic.


The case for an explicit Repository despite the ORM:


- **Test substitution**: in-memory or simplified Repository implementations are easier to write than full ORM substitutes.
- **Interface stability**: business logic depends on Repository methods, not ORM specifics. Migrating from one ORM to another is a Repository implementation swap, not a business-logic rewrite.
- **Domain language**: Repository methods are named in domain terms (`find_by_region`, `find_active_subscribers`) rather than ORM terms (`session.query(Customer).filter_by(...)`). The business logic reads as business logic.


For a small project, the ORM-as-Repository is fine. For a project expected to live more than two years, the explicit Repository layer is usually worth the overhead.


## 7.4 In-memory implementations


The most common form of fake is the in-memory implementation: a Repository (or a queue, or a cache) that stores data in process memory. The 2026 ecosystem has rich options:


- **sqlite (in-memory mode)**: a real SQL engine running in memory. Behaves like Postgres for most read/write operations; differs in concurrency, advisory locks, full-text search, and a few SQL dialect details. Used for tests that exercise SQL.
- **redis-memory-server**: an in-process Redis-compatible store. Used for tests that exercise Redis-specific operations.
- **fakes3 / minio**: in-memory or local-disk S3-compatible storage for tests that hit object stores.
- **Hand-rolled InMemoryRepository**: a Python or TypeScript class with a dict for storage. Used when you control the Repository interface and the in-memory version is simple enough to write.


The trade-off is *fidelity*: more sophisticated in-memory implementations (sqlite, real-Redis-in-memory) catch more bugs that production hits but add complexity to test setup. Hand-rolled fakes catch fewer bugs but are simpler.


A reasonable default: use sqlite or redis-memory-server for system tests that exercise the storage layer; use hand-rolled InMemoryRepository for unit tests that exercise business logic. Both layers have their place.


## 7.5 When mocking hurts


Specific failure modes worth recognizing:


### Over-specified call structure


A test with `mock_repo.find.assert_called_with(1)` and `mock_repo.save.assert_called_once_with(...)` encodes the exact sequence of repository calls. A refactor that changes the sequence (e.g. caching the customer lookup) breaks the test even though the resulting behavior is unchanged. This is the chapter-opening vignette in concrete form.


The fix: assert on outcomes (using a fake or spy), not on internal call structure.


### Mocks that drift from reality


A mock specification is written when the test is written. The real dependency may evolve afterward: new methods, changed return types, added error cases. The mock does not automatically update; it continues to behave as the engineer thought the real dependency behaved when they wrote it. The test passes; production fails.


The fix: use real or fake implementations where feasible; if mocks are necessary, periodically verify them against the real interface (some tools support contract testing).


### Mocks that lie


Subtle but important. A mock returns `None` by default for any method not explicitly stubbed. Production code that calls `customer_repo.find_by_region(region)` and receives `None` may treat this as "no customers in region" when in fact the mock simply was not configured for this call. The test passes; production has the wrong behavior.


The fix: use *strict* mocks that fail on unexpected calls, or use fakes that have realistic default behavior.


## 7.6 The AI-Layer: redirecting LLMs away from over-mocking


LLMs writing tests in 2026 default to mocks. The pattern is consistent: when the test setup needs a Repository, the LLM constructs a mock; when the test needs a downstream service, the LLM constructs a mock; when the test could use any of stub/fake/spy/mock, the LLM picks mock. Why? Because the training corpus is dominated by tutorial code, which uses mocks because mocks are easy to demonstrate in five lines; production code with fakes is harder to find at scale.


### The CLAUDE.md instruction


The 2026 fix is to specify the preference in CLAUDE.md (Chapter 22):


```
## Test doubles
- Prefer fakes over mocks for stateful dependencies. Use the in-memory
  Repository implementations in `tests/fakes/`.
- Use stubs for simple return values.
- Use spies for verifying side effects (emails sent, events published).
- Use mocks only for: external SDKs that cannot be faked, tests that
  specifically verify the interaction protocol (e.g. retry logic).
- If you write a `Mock()` in a test, justify it in a comment.
```


With this instruction, the LLM's defaults shift. The remaining failure mode is the LLM forgetting the instruction in long sessions or in PR-mode; periodically re-anchor by referring to the CLAUDE.md.


### Refactoring mock-heavy tests


When you inherit a test suite full of mocks, do not rewrite all of it at once. The pattern:


1. Identify the top three Repositories or services with the most mock usage across tests.
2. Build an in-memory fake for each.
3. As tests fail or are touched for other reasons, migrate them to the fake.
4. Over a quarter or two, the mock usage drops naturally.


The Trellis engineer in the opening vignette is in the middle of this migration; the test that broke after the refactor used mocks, and migrating it to a fake is part of the fix.


## 7.7 Working example: an end-to-end test setup with fakes


Consider Helix's pricing service. The service depends on a CustomerRepository, a RuleEngine, and an EmailSender. A test of the full pricing flow:


```
# tests/fakes/customer_repo.py
class InMemoryCustomerRepository:
    def __init__(self): self._customers = {}
    def find(self, cid): return self._customers.get(cid)
    def save(self, c): self._customers[c.id] = c
    def find_by_region(self, region):
        return [c for c in self._customers.values() if c.region == region]

# tests/fakes/email_sender.py
class SpyEmailSender:
    def __init__(self): self.sent = []
    def send(self, to, subject, body):
        self.sent.append({'to': to, 'subject': subject, 'body': body})

# tests/fakes/rule_engine.py
class InMemoryRuleEngine:
    def __init__(self, rules): self._rules = rules
    def evaluate(self, customer, product):
        for rule in self._rules:
            if rule.matches(customer, product):
                return rule.outcome
        return DEFAULT_PRICE

# tests/pricing_service_test.py
def test_enterprise_customer_gets_volume_discount_and_notification():
    # Arrange
    customers = InMemoryCustomerRepository()
    customers.save(Customer(id='c1', region='US', tier='enterprise'))
    rules = InMemoryRuleEngine([volume_discount_rule()])
    emails = SpyEmailSender()
    service = PricingService(customers, rules, emails)

    # Act
    result = service.price_for_customer('c1', product_id='p100', quantity=500)

    # Assert
    assert result.unit_price == pytest.approx(0.90)  # 10% volume discount
    assert result.total == pytest.approx(450.00)
    assert len(emails.sent) == 1
    assert 'volume discount' in emails.sent[0]['body']
```


The test reads as a description of the behavior: an enterprise customer with high quantity gets a discount and is notified. No mock setup. No assertions about internal call structure. A refactor that changes how `PricingService` calls its dependencies does not break this test, as long as the resulting behavior (price and notification) is preserved.


This is the test discipline this chapter argues for. It is more setup code than a mock-based version on day one. It pays for itself within three refactors.


## 7.8 Exercises


### Concept Check


**Q1.** You are writing tests for three different functions in a billing module. For each, decide which test double (dummy, stub, fake, spy, or mock) is the right choice and briefly justify:


(a) `format_invoice_pdf(invoice, tax_provider)`; the function calls `tax_provider.rate_for('US-CA')` exactly once and embeds the rate in a PDF template.


(b) `process_subscription_renewal(customer_id, customer_repo, payment_gateway)`; the function reads the customer, computes the new period, updates the customer's renewal date, saves the customer back, then calls `payment_gateway.charge(...)`.


(c) `enforce_rate_limit_with_circuit_breaker(request, downstream_service)`; the function counts failures from the downstream service and opens a circuit breaker after three consecutive errors.


Hint
The right double depends on whether you need *canned return values* (stub), *working state* (fake), *side-effect recording* (spy), or *interaction protocol verification* (mock).


**Answer:**


(a) **Stub.** The function calls one method, uses the return value, and does not exercise the provider's state. A stub that returns `Decimal('0.0725')` for any call is sufficient. A fake would be over-engineering; a mock would over-specify the call signature.


(b) **Fake (in-memory `CustomerRepository`).** The function reads → modifies → writes, so the test needs state that survives between calls. The `customer_repo` is stateful; an in-memory implementation is the natural choice. The `payment_gateway`, by contrast, is a side-effecting call: use a **spy** there so the test can assert "exactly one charge for this amount happened." (One test, two doubles, two different reasons.)


(c) **Mock.** The behavior under test *is* the interaction protocol: counting failures, opening the breaker after the threshold. Configure the mock to return errors three times then succeed; assert that the breaker's state changes at the right moment. This is one of the rare cases where mocks are the right tool; the call structure *is* the spec.


The general rule (§7.2): stubs for simple return values, fakes for stateful read-write, spies for side-effect verification, mocks for protocol-specific tests. Dummies satisfy signatures when the dependency is never exercised in the test path.


**Q2.** Explain why a test full of `mock.assert_called_with(...)` assertions is brittle. Give a concrete refactor that would break such tests unnecessarily.


Hint
What does the assertion encode about the production code?


**Answer:** `mock.assert_called_with(...)` encodes the exact sequence and arguments of internal calls into the test. Any change to the internal call structure (caching, batching, reordering) breaks the test even if the resulting behavior is identical.


Concrete refactor: a function `process_order(order)` calls `customer_repo.find(order.customer_id)` then later calls `customer_repo.find(order.customer_id)` again (two fetches). A reviewer says "fetch once, reuse" and refactors to a single fetch. Behavior unchanged. But tests that asserted `customer_repo.find.assert_called_with(order.customer_id)` (with `_called_once_with` variants) now fail because the call count changed. Hours of test rework for a behavior-neutral refactor.


The fix: use a fake or spy that asserts on the resulting state or observable behavior, not on internal call structure. Then the refactor causes zero test failures.


**Q3.** When is a mock appropriate? Give an example where you would intentionally choose a mock over a fake.


Hint
The §7.2 list mentions three categories.


**Answer:** Mocks are appropriate when:


(a) The dependency cannot be faked easily. Example: a Stripe SDK whose internal behavior is complex and not worth re-implementing in tests. Mock the specific method (`stripe.Charge.create`) the function calls.


(b) The test is specifically about the interaction protocol. Example: a circuit-breaker test that verifies the breaker opens after three consecutive failures. The test mocks the downstream service, configures it to fail three times, then asserts that the breaker's state changes. The interaction (the number of retries before the breaker opens) is the behavior being tested.


(c) The behavior is the protocol itself, not the result. Example: a retrying HTTP client that should retry on 5xx but not on 4xx. The test mocks the HTTP transport, configures it to return specific status codes, and verifies the retry behavior.


In each case, the call structure is the *subject* of the test, not the implementation detail. So encoding it in the assertion is appropriate.


**Q4.** A staff engineer pushes back on your proposal to add a Repository layer between the business logic and the ORM (SQLAlchemy in this codebase). Their argument: "SQLAlchemy already gives you a typed object-oriented API to the database. Adding a Repository on top is just an extra layer of indirection; exactly the pattern-tax Chapter 13 warns against. We are a 3-engineer team on a 6-month-old codebase; we do not need this." Construct your response. When are they right and when are they wrong, specifically for this team?


Hint
The Repository's value depends on (a) testing pain, (b) codebase lifetime, (c) likelihood of storage migration, (d) domain-language clarity.


**Answer:** They are partly right and partly wrong; the answer is "it depends on the dimensions they did not weigh."


**Where they are right (don't add it yet):**


- 3-engineer team, 6-month codebase, no storage-migration on the horizon, business logic is thin "store this, retrieve that." Adding a Repository now is pattern-tax in §13.3's exact sense; speculative flexibility that will never be exercised. The ORM-as-Repository shortcut is fine here. Save the work.


**Where they are wrong (might want it soon):**


- If the test suite is already painful (every test of `OrderService` requires Postgres-in-Docker because the test cannot easily substitute the database), that pain compounds linearly with the number of tests. A Repository plus in-memory fake makes 100 unit tests run in milliseconds instead of seconds; the test investment pays back within a quarter even on a small team.
- If business logic is starting to read like ORM code (`session.query(Subscriber).filter(...).filter(...).options(joinedload(...))` inside what should be domain logic), the codebase is leaking persistence into business logic. The Repository's *domain-language* benefit applies regardless of team size.


**Concrete test:** Look at one randomly-chosen service-layer method. Can you read its purpose in domain terms (`active subscribers in region X`), or does it require translating ORM idioms? If translation is needed, the Repository pays off now, not later.


**My recommendation to the staff engineer:** "You're right that we don't need it everywhere. Let's add it for the one entity where testing is most painful (probably `Customer`) and see if the testing speedup is real. If yes, expand. If no, don't expand."


The general rule (§7.3): Repository pays off when (a) testing is painful enough that fakes matter, or (b) the codebase will outlive a single ORM choice, or (c) business logic should read as business logic. Below those thresholds, the ORM is the Repository; the staff engineer is right.


### Application Problems


**Q5.** Identify a mock-heavy test file in your codebase. Pick one mock and rewrite the test using a fake instead. Compare the resulting test for readability and brittleness.


Hint
The fake usually requires writing or finding an in-memory implementation; the upfront cost is balanced by the reduced brittleness.


**Answer:** This is an open exercise. A common finding: the mock-based test is shorter (5-10 lines of mock setup), but each assertion encodes call structure. The fake-based test is longer (10-20 lines for the fake plus 5 for the test), but each assertion is about outcome. After the rewrite, the test reads more naturally as a description of behavior, and a behavior-neutral refactor of the production code does not break it.


The investment in the fake is amortized: the same fake serves many tests. After three or four tests use the fake, the per-test cost is lower than the mock-based equivalent.


**Q6.** Implement an in-memory Repository for one entity in your codebase. Use it in at least three tests. Report the test code before and after.


Hint
Start with the simplest interface (find, save) and add methods as tests need them.


**Answer:** This is an open exercise. A reasonable in-memory Repository for a Customer entity:


```
class InMemoryCustomerRepository:
    def __init__(self):
        self._customers: dict[str, Customer] = {}
    def find(self, cid: str) -> Optional[Customer]:
        return self._customers.get(cid)
    def save(self, customer: Customer) -> None:
        self._customers[customer.id] = customer
    def find_by_region(self, region: str) -> list[Customer]:
        return [c for c in self._customers.values() if c.region == region]
    def delete(self, cid: str) -> None:
        self._customers.pop(cid, None)
```


Before: three tests with three separate Mock setups. After: three tests that share one fake. The before is longer per test and brittle; the after is shorter per test and robust.


The fake itself is about 15 lines. It is also itself testable: write a few tests that verify the fake's behavior matches the contract (find returns None for missing IDs, save-then-find returns the saved customer, etc.). This is a small investment that pays off across the test suite.


**Q7.** Take an AI-generated test that uses mocks. Apply the §7.6 redirection: rewrite the test using a fake or spy where appropriate. Update the CLAUDE.md with the test-double preference. Run the AI again on a similar test; verify it now uses the fake.


Hint
The CLAUDE.md update is the durable fix; the rewrite is the immediate one.


**Answer:** This is an open exercise. The CLAUDE.md update looks like the §7.6 example. After the update, prompt the AI with the same test request; the test should now construct fakes from `tests/fakes/` rather than `Mock()` objects. If the AI does not comply, strengthen the CLAUDE.md with more specific instructions (e.g. "use InMemoryCustomerRepository from tests/fakes/customer_repo.py for all tests of OrderService").


The durable lesson: AI behaviors that violate a team convention are a CLAUDE.md gap. The fix is the CLAUDE.md update, not endless review-and-rewrite of individual PRs.


### Think Deeper


**Q8.** Defend or refute the position: "All tests should use real or in-memory implementations; mocks should be banned from the codebase." What is the strongest counter-example?


**Discussion:** For the ban: mocks produce brittleness; fakes produce robustness; if every test uses fakes, the refactoring discipline of Chapter 10 is dramatically smoother; the prohibition is simple and enforceable.


Against the ban: some dependencies cannot reasonably be faked. Vendor SDKs (Stripe, Twilio, large cloud SDKs) are too complex to re-implement; the test must use a mock or a thin wrapper. Some tests are *about* the interaction protocol (retry behavior, circuit-breaker behavior); the call structure is the subject of the test, and mocking is the natural expression.


The strongest counter-example: testing a circuit-breaker's behavior across many failure scenarios. The breaker's job is to count failures and open after a threshold. Without a mock that can be configured to fail N times then succeed, the test must construct a real failing service, which is impractical and slow. Mocks are essential here.


The synthesis: the right rule is "fakes by default, mocks when justified, justification documented." Banning mocks outright is too strong; making them the default is too weak. Carmen's Currents adopted exactly this rule: PRs with new `Mock()` constructions require a one-line justification in the test docstring.


**Q9.** Trace the relationship between Chapter 5 (test pyramid), Chapter 6 (mutation testing), and this chapter (test doubles). How do the three disciplines compose? Where do they conflict?


**Discussion:**


Compositions:


- **Test pyramid + test doubles**: the pyramid's pressure is for fast unit tests at the bottom. Fast unit tests require lightweight isolation, which is what test doubles provide. Without doubles, unit tests are slow (they hit real dependencies); without the pyramid, the team does not invest in doubles. The two compound.
- **Mutation testing + test doubles**: mutation testing reveals when tests with weak doubles miss bugs. A mock that returns `None` for all calls produces tests that catch nothing; mutation testing surfaces this as low mutation scores even at high coverage. Mutation testing thus disciplines the doubles choice: weak doubles produce weak mutation scores.
- **Pyramid + mutation testing**: the pyramid's shape is the input; the mutation score is the output of each layer. A good pyramid with good doubles produces strong mutation scores at the unit layer; a bad pyramid or bad doubles produces weak scores even at high coverage.


Tensions:


- **Fake fidelity versus speed**: high-fidelity fakes (sqlite, redis-memory-server) catch more bugs but slow down the unit tests, fighting the pyramid's speed pressure. The resolution is to use lower-fidelity fakes for unit tests and higher-fidelity for integration tests; the pyramid distributes the fidelity-cost trade-off across layers.
- **Mock-based test brittleness versus completeness**: mocks let you verify protocols (good for mutation testing on interaction-heavy code) but produce brittle tests (bad for refactoring under test, Chapter 10). The two pressures pull in opposite directions; the resolution is to localize mocks to the small number of protocol-specific tests where they belong and use fakes everywhere else.


The general lesson: the disciplines are not independent. Adopting one without the others produces partial benefits and unexpected costs; adopting all three together produces the test suite that the rest of this book assumes you have.


## Chapter Summary


The five test doubles (§7.1) are a spectrum, and choosing the right level is part of the craft. Dummies satisfy signatures; stubs return canned values; fakes have working logic with shortcuts; spies record interactions; mocks add expectations. Stubs and spies are simple and safe; fakes are the workhorses for stateful dependencies; mocks are the right tool for a narrow class of protocol-specific tests but are over-used in practice.


The Repository pattern (§7.3) makes fakes ergonomic by giving each entity a small interface that test implementations can satisfy. Even with an ORM, an explicit Repository pays off in test substitutability, interface stability, and domain-language clarity. In-memory implementations (§7.4) range from hand-rolled fakes to sqlite and redis-memory-server; the right fidelity depends on the layer (unit tests want speed, integration tests want fidelity).


Mocking hurts (§7.5) when it over-specifies call structure, drifts from reality, or lies through silent defaults. The fixes are using fakes for stateful behavior, contract-testing mocks against real interfaces periodically, and preferring strict mocks that fail on unexpected calls.


The AI-Layer (§7.6) is that LLMs over-mock by default; the CLAUDE.md instruction is the durable fix; the gradual migration to fakes is the codebase-level fix. The Helix and Trellis examples illustrate both the cost of mocking (the 47-test refactor) and the payoff of fakes (the comparable refactor that broke zero tests).


Chapter 8 takes the test discipline to its strategic question: when to TDD and when to test-after. With Chapters 5, 6, and 7 in place, the team has the tools to choose; without them, the choice is academic because the tests would not be good enough either way.


### Three Takeaways


1. **Write one in-memory Repository this week.** Pick the most-mocked entity in your test suite. Build the in-memory version (15–30 lines). Use it in three tests. Compare to the mock version for readability and brittleness. Then expand to more tests as you touch them.
2. **Make new `Mock()` constructions require a one-line justification in the test.** Not "ban mocks"; too strong. But making them require explicit reasoning shifts the default toward fakes without imposing a rule no one will follow.
3. **Add a "Test doubles" section to your CLAUDE.md.** Specify: fakes by default for stateful dependencies, stubs for canned values, spies for side effects, mocks only when justified. The agent's defaults shift toward your defaults; review noise drops within a sprint.

© Socratopia — socratopia.app← PreviousProperty-Based and Mutation TestingNext →TDD vs Test-After — The Honest Debate•*The lowest-friction takeaway: pick the most-mocked entity in your suite, build a 15 to 30 line in-memory version, use it in three tests, then compare readability and brittleness against the mock version. Want to pick the entity together this week?

Download FreeSocratopia · No reading required · No language barrier