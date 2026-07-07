# Chapter 7: Data + Behavior — Dataclasses, Pydantic v2, and Protocols


If you came to Python from Java or C# or C++, you learned object-oriented programming through *classes*: you put your data in classes, you put your behavior in classes, and the question "should this be a class?" never came up because *everything* was a class. Python in 2026 is different. Most modern Python is *not* classical-OOP. It is *data-shaped*. Most types in a contemporary Python codebase are dataclasses, Pydantic models, TypedDicts, or NamedTuples: types that describe *what* data looks like, with classes-with-methods reserved for the smaller set of cases where behavior really lives with data.


This chapter is the modern Python practitioner's data-modeling chapter. We will cover the `@dataclass` decorator (the modal data container in 2026), Pydantic v2 (the validated-data king), TypedDict (typed dict shape without a class), NamedTuple (immutable record), and Protocols (structural typing for interfaces). We will give you a decision matrix so you can choose between them without thinking. We will hit the version-drift trap (Thread C lie #2: Pydantic v1 vs v2 idioms in the same file) explicitly. Classical inheritance is *not* in this chapter: we defer it to Chapter 12, where it belongs.


The voice anchor for this chapter is Luciano Ramalho, whose *Fluent Python* book is the canonical deep treatment of these topics. Ramalho's instinct is to look at *the language as art*: the syntax choices, the design tradeoffs, the small elegances that distinguish Pythonic types from their Java cousins. We are not going as deep as Ramalho does, but we are trying to bring some of his sensibility.


## 7.1 The Modern Python Stance: Data First


A piece of orthodox Java teaching: *don't expose your fields; put them behind getters and setters*. The reasoning was that the API contract should not depend on the implementation, so wrapping fields in methods gave you flexibility to change the implementation later.


A piece of modern Python teaching: *most of your types are data containers; expose the fields, document the types, and trust your callers*. The reasoning is opposite: Pythonic code is short, idiomatic, and direct, and forcing every attribute through a getter is ceremony that does not pay off in practice. Python's property mechanism (which we cover briefly later) lets you swap a field for a computed property *without changing the API*, so the "flexibility" argument fails.


The 2026 default for a record type is `@dataclass`. The 2026 default for a record type at a *system boundary* (API input, config, external data) is `Pydantic v2`. The 2026 default for a typed dict (for use cases that should remain dict-shaped) is `TypedDict`. The 2026 default for a small immutable record is `NamedTuple`. The 2026 default for a "duck-typed interface" is `Protocol`.


Custom classes with methods (`class Account: def __init__(self, ...): ...`) are reserved for cases where:


- The type has *meaningful behavior* beyond field access (a parser, a state machine, an iterator).
- The type implements a framework contract (Django model, PyTorch `nn.Module`, FastAPI dependency).
- The type genuinely benefits from inheritance (rare, but it happens).


If your class has no methods beyond `__init__` and maybe `__repr__`, it should be a `@dataclass`. If it has only a `validate` step, it should probably be a Pydantic model.


## 7.2 The `@dataclass` Decorator


The `@dataclass` decorator (added in Python 3.7) turns a class with type-annotated attributes into a record-like type with auto-generated `__init__`, `__repr__`, `__eq__`, and (with options) other dunders:


```
from dataclasses import dataclass

@dataclass
class Patient:
    patient_id: str
    name: str
    age: int
    notes: str = ""

p = Patient(patient_id="P-001", name="Alice", age=30)
print(p)
# Patient(patient_id='P-001', name='Alice', age=30, notes='')

p == Patient("P-001", "Alice", 30)    # True (field-by-field equality)
```


The decorator reads the type annotations on the class body, generates an `__init__` that takes those as parameters (in order), generates a `__repr__` that prints them all, and generates an `__eq__` that compares field-by-field. You can override any of these by writing them in the class body; the decorator only generates what is missing.


Key options:


```
@dataclass(frozen=True)        # makes the instance immutable; auto-generates __hash__
@dataclass(slots=True)         # adds __slots__ for memory efficiency (3.10+)
@dataclass(kw_only=True)       # makes all parameters keyword-only (3.10+)
@dataclass(eq=False)           # don't auto-generate __eq__
@dataclass(order=True)         # auto-generate __lt__, __le__, __gt__, __ge__
```


Combining: `@dataclass(frozen=True, slots=True)` is the modern preference for *immutable, memory-efficient, hashable* records. Use it for value-like types that travel around your program.


Default values use the `=default` syntax. For mutable defaults, you need the `field` factory:


```
from dataclasses import dataclass, field

@dataclass
class Patient:
    patient_id: str
    tags: list[str] = field(default_factory=list)
```


`field(default_factory=list)` creates a fresh list per instance. Without this, every instance would share one list (the mutable-default trap, again). Trying to use `tags: list[str] = []` directly raises a `ValueError` at class definition time because the dataclass decorator detects mutable defaults and refuses to accept them. This is Python protecting you from the trap.


The `__post_init__` method runs after the auto-generated `__init__`:


```
@dataclass
class Range:
    low: int
    high: int

    def __post_init__(self):
        if self.low > self.high:
            raise ValueError(f"low ({self.low}) must be &#x3C;= high ({self.high})")
```


Use `__post_init__` for invariant checks, derived-field computation, or any setup that needs the fields populated.


A dataclass with methods is fine:


```
@dataclass
class Vector:
    x: float
    y: float

    def magnitude(self) -> float:
        return (self.x ** 2 + self.y ** 2) ** 0.5

    def __add__(self, other: "Vector") -> "Vector":
        return Vector(self.x + other.x, self.y + other.y)
```


This is the canonical Pythonic class for a value type: data fields with a few methods that operate on them. The `@dataclass` decorator generates the `__init__`, `__repr__`, and `__eq__`; you write the domain methods.


## 7.3 Frozen Dataclasses and Slots


`frozen=True` makes the instance immutable. Assignment to fields raises `FrozenInstanceError`:


```
@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(1, 2)
p.x = 5    # FrozenInstanceError
```


Frozen dataclasses are automatically hashable (Python generates a `__hash__` from the fields' values). This means you can use them as dict keys or set elements:


```
points = {Point(0, 0): "origin", Point(1, 1): "diagonal"}
```


`slots=True` (Python 3.10+) adds `__slots__` containing the field names. This is the memory optimization from Chapter 2 §2.10: instances cannot have attributes added at runtime, but they use about 4x less memory and have faster attribute access.


Combining `frozen=True, slots=True` gives you Python's closest equivalent to a Rust `struct` or a Swift `let`-bound value: immutable, hashable, memory-efficient, with named fields and auto-generated arithmetic-of-equality. For value types (Coordinates, Money, Timestamps, RGB colors, anything that "is what it is and does not change"), this is the modern stance.


## 7.4 attrs: The Older Cousin


The `attrs` library (`pip install attrs`) predates `@dataclass` by several years and offers a similar but more flexible interface:


```
import attrs

@attrs.define
class Patient:
    patient_id: str
    name: str
    age: int = 0
```


`attrs.define` is roughly equivalent to `@dataclass(slots=True, eq=True)`. The library has more options for validation, conversion, and customization than stdlib dataclasses, and it predates the stdlib version. Many older codebases use `attrs` extensively.


The 2026 stance: if you are starting fresh, use stdlib `@dataclass` (no extra dependency, native support, sufficient for most cases). If you are working in a codebase that already uses `attrs`, continue to use it; the migration to `@dataclass` is rarely worth the churn. If you need features `@dataclass` does not provide (validators on individual fields, converters that transform inputs, more flexible inheritance), `attrs` is still a reasonable choice.


## 7.5 TypedDict and NamedTuple


Two more containers from the standard library.


### TypedDict


`TypedDict` describes the *shape* of a dict, for the type checker, without changing the dict at runtime:


```
from typing import TypedDict

class PatientDict(TypedDict):
    patient_id: str
    name: str
    age: int
    notes: str

p: PatientDict = {"patient_id": "P-001", "name": "Alice", "age": 30, "notes": ""}
```


`p` is a regular dict at runtime. The type checker (pyright, mypy) knows it should have these specific keys and types. The checker will flag:


- Missing required keys.
- Extra keys not declared in the TypedDict.
- Wrong types for declared keys.


TypedDict is most useful when:


- Your data originates as a dict (JSON, kwargs, API responses) and you want types without converting to a class.
- Multiple functions pass the dict around, and the type checker should verify the keys.
- You want documentation of the dict's shape that the type checker can verify.


Optional vs required keys are declared with `total=False` or with explicit `NotRequired`:


```
from typing import TypedDict, NotRequired

class PatientDict(TypedDict):
    patient_id: str             # required
    name: str                   # required
    age: NotRequired[int]       # optional (3.11+)
    notes: NotRequired[str]     # optional
```


### NamedTuple


`NamedTuple` (the typing.NamedTuple version, which is more modern) gives you a tuple with named fields:


```
from typing import NamedTuple

class Location(NamedTuple):
    latitude: float
    longitude: float
    elevation: float = 0.0

home = Location(37.7749, -122.4194)
home.latitude              # 37.7749
home[0]                    # 37.7749 (still indexable)
lat, lon, elev = home      # unpacking still works
home._replace(elevation=15.0)    # new namedtuple, original unchanged
```


NamedTuple is immutable, indexable, hashable, and uses tuple-level memory (very compact). Good for small immutable records. As of 3.6+, it can have methods and default values.


Choosing between NamedTuple and frozen-slot dataclass:


- NamedTuple is *tuple-shaped*: you can index by position, you can unpack, you can compare with regular tuples.
- Frozen dataclass is *class-shaped*: you access by attribute only; comparison is type-aware (`Vector(1,2) != (1,2)`).
- NamedTuple is slightly faster to construct and slightly more memory-efficient.
- Dataclass is more flexible (inheritance, more options).


For tiny records (2-3 fields, no methods), NamedTuple is fine. For records that might grow or that benefit from class-like semantics, dataclass is preferred.


## 7.6 Pydantic v2: The Validated-Data King


Pydantic is a library for *validated data*. You declare a model with type-annotated fields; Pydantic generates an `__init__` that validates and (optionally) coerces input data, with rich error reporting. Pydantic models are the modern Python standard for boundary validation: API inputs, configuration files, environment variables, anywhere you receive data from outside your trust boundary.


The basics:


```
from pydantic import BaseModel

class Patient(BaseModel):
    patient_id: str
    name: str
    age: int
    notes: str = ""
```


Looks like a dataclass, with `BaseModel` as the parent. The difference is *validation*. If you try to construct a `Patient` with the wrong types:


```
Patient(patient_id="P-001", name="Alice", age="thirty")
# pydantic_core._pydantic_core.ValidationError: 1 validation error for Patient
# age
#   Input should be a valid integer, unable to parse string as an integer ...
```


The error message names the field, the bad value, and the rule that was violated. For complex models with many fields, this granular reporting is invaluable.


### Pydantic v2 is the current version


Pydantic v2 was released in mid-2023. It is a major rewrite with a Rust-based validation core, dramatically faster than v1 (often 5-20x). It has API differences from v1; mixing v1 and v2 idioms in the same code is *Thread C lie #2*: a common AI-generated bug pattern in 2024-2026.


The key version-drift markers:


| v1 (deprecated) | v2 (current) |
|---|---|
| `.dict()` | `.model_dump()` |
| `.json()` | `.model_dump_json()` |
| `.parse_obj(...)` | `.model_validate(...)` |
| `.parse_raw(...)` | `.model_validate_json(...)` |
| `class Config: ...` | `model_config = ConfigDict(...)` |
| `@validator` | `@field_validator` |
| `@root_validator` | `@model_validator` |
| `pydantic.BaseSettings` | `pydantic_settings.BaseSettings` (separate package!) |


If you see `.dict()` in code written in 2026, it is either v1 code (a maintenance issue) or AI-generated code that confused the versions. Either way, modernize it.


### Field validators


To add custom validation to a field:


```
from pydantic import BaseModel, field_validator

class Patient(BaseModel):
    patient_id: str
    age: int

    @field_validator("age")
    @classmethod
    def age_must_be_reasonable(cls, v: int) -> int:
        if v &#x3C; 0 or v > 150:
            raise ValueError(f"age {v} is outside reasonable range")
        return v

    @field_validator("patient_id")
    @classmethod
    def patient_id_must_be_formatted(cls, v: str) -> str:
        if not v.startswith("P-"):
            raise ValueError("patient_id must start with 'P-'")
        return v
```


The `@field_validator(name)` decorator marks a class method as a validator for a specific field. It receives the value, can raise `ValueError` to reject, and returns the (possibly transformed) value.


### Model validators


For cross-field validation, use `@model_validator`:


```
from pydantic import BaseModel, model_validator

class Range(BaseModel):
    low: int
    high: int

    @model_validator(mode="after")
    def check_order(self) -> "Range":
        if self.low > self.high:
            raise ValueError(f"low ({self.low}) > high ({self.high})")
        return self
```


`mode="after"` means the validator runs after individual fields are validated; the method receives the assembled model.


### Discriminated unions


Pydantic v2 has rich support for discriminated unions, which are common for parsing varied JSON payloads:


```
from pydantic import BaseModel, Field
from typing import Literal, Annotated

class CreateAction(BaseModel):
    type: Literal["create"]
    name: str

class DeleteAction(BaseModel):
    type: Literal["delete"]
    id: str

Action = Annotated[
    CreateAction | DeleteAction,
    Field(discriminator="type"),
]

class Request(BaseModel):
    action: Action
```


When parsing JSON, Pydantic looks at the `type` field to decide which variant to validate. This pattern is heavily used for API request types, event payloads, and configuration variants.


### Settings management


`pydantic_settings.BaseSettings` (a separate package: `pip install pydantic-settings`) loads configuration from environment variables, dotenv files, and other sources:


```
from pydantic_settings import BaseSettings, SettingsConfigDict

class AppConfig(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_prefix="APP_")

    db_host: str
    db_port: int = 5432
    debug: bool = False

config = AppConfig()
# Reads APP_DB_HOST, APP_DB_PORT, APP_DEBUG from environment or .env
```


This is the modern Python config pattern: typed, validated, with a single source of truth. It replaces the older patterns of reading environment variables one at a time and converting types manually.


### Alternatives to Pydantic Settings


`pydantic-settings` is the right default for most Python applications, but three other configuration libraries are worth knowing about because they own specific niches.


**Hydra** (`pip install hydra-core`, from Meta AI) is the ML-research configuration standard. It composes YAML files into a hierarchical config, supports config-group selection from the command line (`python train.py model=resnet50 data=cifar10`), and integrates with experiment trackers. Where Pydantic Settings is "env vars + dotenv → typed model," Hydra is "many YAML files → composed config object, with structured override syntax." For ML training scripts that have dozens of nested options (model architecture × optimizer × scheduler × dataset × augmentation), Hydra is genuinely cleaner. The cost: Hydra is a heavier dependency and has its own opinionated lifecycle (`@hydra.main(...)` decorator wraps your entry point).


**OmegaConf** (`pip install omegaconf`, also from Meta) is the lower-level library Hydra is built on. It loads YAML/JSON/dict into a typed config object with attribute access (`cfg.model.layers` instead of `cfg["model"]["layers"]`) and supports variable interpolation (`${oc.env:HOME}/data`). Reach for OmegaConf directly when you need its features without Hydra's composition machinery.


**dynaconf** (`pip install dynaconf`) handles multi-environment configs (dev/staging/prod) with environment-aware overrides, secret-manager integration (Vault, AWS), and TOML/YAML/Python sources. Popular in Flask and Django shops; less common in modern FastAPI codebases.


The 2026 decision tree:


- *Standalone Python service with env-var config*: Pydantic Settings.
- *ML research script with deep nested config*: Hydra (or OmegaConf directly).
- *Multi-environment web app needing per-env overrides + secret managers*: dynaconf, or Pydantic Settings + your own env-loader.


For everything in this book that isn't ML training, Pydantic Settings is the right answer. The mention of Hydra and OmegaConf is so you recognize them when reading ML research code; the mention of dynaconf is so you don't reinvent its features in a Flask shop.


## 7.7 Aiyana's HIPAA-Aware Pydantic Model


Aiyana, at Beacon Health AI, designs a Pydantic model for clinical events that thread through the company's pipelines. The model has to enforce HIPAA-aware constraints: PHI fields are typed separately from non-PHI fields, validators ensure that obvious mistakes (PHI in a field marked as non-PHI) are caught at parse time.


```
from datetime import datetime
from typing import Annotated, Literal
from pydantic import BaseModel, Field, field_validator, model_validator


class ClinicalEvent(BaseModel):
    """A clinical event in the Beacon Health AI pipeline.

    PHI fields (patient_id, name, date_of_birth) are validated separately
    from non-PHI fields. The model enforces that the redaction status is
    consistent: if redacted=True, PHI fields must be the sentinel string.
    """
    event_id: Annotated[str, Field(pattern=r"^E-\d{10}$")]
    event_type: Literal["admission", "discharge", "lab_result", "note", "imaging"]
    timestamp: datetime

    # PHI (protected health information)
    patient_id: Annotated[str, Field(pattern=r"^P-\d{8}$")]
    patient_name: str | None = None    # only when not redacted
    date_of_birth: datetime | None = None    # only when not redacted

    # Clinical content (may itself contain incidental PHI)
    notes: str = ""

    # Metadata
    source_system: str
    redacted: bool = False
    confidence: float = Field(default=1.0, ge=0.0, le=1.0)

    @field_validator("patient_id")
    @classmethod
    def patient_id_format(cls, v: str) -> str:
        if not v.startswith("P-"):
            raise ValueError("patient_id must start with 'P-'")
        return v

    @model_validator(mode="after")
    def redaction_consistency(self) -> "ClinicalEvent":
        if self.redacted:
            if self.patient_name is not None and self.patient_name != "[REDACTED]":
                raise ValueError("patient_name must be '[REDACTED]' on redacted events")
            if self.date_of_birth is not None:
                raise ValueError("date_of_birth must be None on redacted events")
        return self
```


This model captures the data contract for a clinical event: which fields are required, which are optional, which are PHI (and how they behave under redaction), what the values must look like. Parsing untrusted JSON into this model is the single point where Aiyana ensures the data is well-formed. Downstream code can trust that any `ClinicalEvent` object satisfies all the invariants.


Compare this to the alternative: passing dicts around and checking constraints in every consuming function. The Pydantic version is more concise, type-checked, and (since validation happens once at the boundary) faster overall.


## 7.8 Protocols (PEP 544): Structural Typing


Python's typing system primarily uses *nominal* typing: `isinstance(x, SomeClass)` is True only if `x` is an instance of `SomeClass` or a subclass. For duck-typed interfaces, this is too strict; you want "any object that has a `.read()` method that returns bytes" to be acceptable, regardless of whether it inherits from a specific base class.


PEP 544 added `Protocol`, which is *structural* typing. A class is considered to "implement" a Protocol if it has the right methods and attributes, regardless of inheritance:


```
from typing import Protocol

class Readable(Protocol):
    def read(self, size: int = -1) -> bytes: ...

def consume(reader: Readable) -> bytes:
    return reader.read()
```


`consume` accepts any object with a `.read(size=int) -> bytes` method. A file object, a `BytesIO`, a custom class implementing the right method, a mock object: all are acceptable. The type checker verifies the structural match at call sites.


Protocols are the Pythonic answer to *interfaces* without forcing all implementations to inherit from a common base class. They formalize duck typing, in the sense that they let you state the duck's shape in a way the type checker can verify.


The standard library has several common Protocols built in (`Iterable`, `Iterator`, `Container`, `Sized`, `Hashable`, `Awaitable`, `AsyncIterable`, ...). Most user code will use these and rarely need to define new Protocols. When you do define one, the decision is *what minimal interface do I actually need from my caller's input*, and the answer should be small (one to three methods).


## 7.9 Decision Matrix: Which Type for Which Job?


A practical chart, the kind of thing you might pin above your desk.


| Use case | Type |
|---|---|
| Validated boundary input (API, config, env vars) | **Pydantic BaseModel** |
| Internal record with named fields, possible methods | **@dataclass** |
| Immutable, hashable record (set element, dict key) | **@dataclass(frozen=True, slots=True)** |
| Tiny immutable record (2-3 fields, no methods) | **NamedTuple** |
| Dict shape with type checking, stays a dict at runtime | **TypedDict** |
| Interface ("anything with these methods") | **Protocol** |
| State machine or framework participant with real behavior | **regular class** |
| Configuration loaded from env | **pydantic_settings.BaseSettings** |


The chart is a heuristic. Edge cases exist. But in 80% of cases, choosing the modern container for the use case will give you cleaner, faster, more maintainable code than the old "always use a class" pattern.


### Wen on Pydantic-everywhere


Wen Park, on a recent OSS PR review for a library that wraps a third-party API:


> *Every internal data type in this PR is a Pydantic `BaseModel`. The connection-pool entries, the rate-limiter buckets, the in-memory cache values. Pydantic at the boundary is the right call — but you've imported the validation machinery for objects you yourself construct from already-validated data. Each instantiation pays a validator-walking cost; the JSON-schema generation runs at import. For 10,000 connections per second this matters. Make the interior `@dataclass(frozen=True, slots=True)` — same field declarations, free of validation overhead, hashable for the pool dict. Keep `BaseModel` for the API request/response classes where the validation is actually doing work.*


The point: the choice between dataclass and Pydantic is *contextual*, not aesthetic. Pydantic at boundaries, dataclasses for the interior is the modern Pythonic discipline, and Wen's review reaches for the heuristic without ceremony because it has been internalized. The library accepted the change; the latency p99 dropped by 8% on the next release.


## 7.10 AI Collaboration Sidebar: Artifact Dissection


The sidebar in this chapter is *artifact dissection*: we examine a piece of LLM-generated Python that mixes Pydantic v1 and v2 idioms, and we identify every drift.


Here is the artifact, a 60-line "user model" generated by Claude in mid-2024:


```
from pydantic import BaseModel, validator, BaseSettings
from typing import Optional


class UserSettings(BaseSettings):
    db_url: str
    debug: bool = False
    api_key: str

    class Config:
        env_prefix = "USER_"
        env_file = ".env"


class User(BaseModel):
    id: int
    name: str
    email: str
    age: Optional[int] = None
    settings: UserSettings

    class Config:
        orm_mode = True
        allow_population_by_field_name = True

    @validator("email")
    def email_must_contain_at(cls, v):
        if "@" not in v:
            raise ValueError("invalid email")
        return v

    @validator("name")
    def name_must_be_long_enough(cls, v):
        if len(v) &#x3C; 2:
            raise ValueError("name too short")
        return v


def user_to_dict(user: User) -> dict:
    return user.dict(exclude={"settings"})


def user_from_json(data: str) -> User:
    return User.parse_raw(data)


if __name__ == "__main__":
    settings = UserSettings()
    user = User.parse_obj({"id": 1, "name": "Alice", "email": "a@b.com", "settings": settings.dict()})
    print(user_to_dict(user))
```


Mark every Pydantic-version drift and every other smell. Then we will write the corrected v2 version.


**Drift markers and other issues:**


1. `from pydantic import BaseSettings`: **wrong.** In v2, `BaseSettings` moved to the separate package `pydantic_settings`. The correct import is `from pydantic_settings import BaseSettings, SettingsConfigDict`.
2. `from pydantic import validator`: **deprecated.** v2 uses `field_validator`.
3. `class Config: ...` inside the model: **deprecated.** v2 uses `model_config = ConfigDict(...)` or `SettingsConfigDict` for settings.
4. `class Config: env_prefix = "USER_"`: v2 syntax is `model_config = SettingsConfigDict(env_prefix="USER_", env_file=".env")`.
5. `class Config: orm_mode = True`: v2 renamed this to `from_attributes=True`.
6. `class Config: allow_population_by_field_name = True`: v2 renamed this to `populate_by_name=True`.
7. `@validator("email") def ...(cls, v):`: missing `@classmethod` decorator (was implicit in v1, must be explicit in v2). And the decorator name is `field_validator`.
8. `user.dict()`: v2 method is `model_dump()`.
9. `User.parse_obj(...)`: v2 method is `model_validate(...)`.
10. `User.parse_raw(...)`: v2 method is `model_validate_json(...)`.
11. `from typing import Optional`: not wrong, but in modern code (3.10+), `int | None` is preferred over `Optional[int]`.


The corrected v2 version:


```
from pydantic import BaseModel, ConfigDict, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class UserSettings(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="USER_", env_file=".env")

    db_url: str
    debug: bool = False
    api_key: str


class User(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: int
    name: str
    email: str
    age: int | None = None
    settings: UserSettings

    @field_validator("email")
    @classmethod
    def email_must_contain_at(cls, v: str) -> str:
        if "@" not in v:
            raise ValueError("invalid email")
        return v

    @field_validator("name")
    @classmethod
    def name_must_be_long_enough(cls, v: str) -> str:
        if len(v) &#x3C; 2:
            raise ValueError("name too short")
        return v


def user_to_dict(user: User) -> dict:
    return user.model_dump(exclude={"settings"})


def user_from_json(data: str) -> User:
    return User.model_validate_json(data)


if __name__ == "__main__":
    settings = UserSettings()
    user = User.model_validate({
        "id": 1,
        "name": "Alice",
        "email": "a@b.com",
        "settings": settings.model_dump(),
    })
    print(user_to_dict(user))
```


Twelve corrections. The lesson: Pydantic v1-to-v2 drift is one of the most common bugs in AI-generated 2024-2026 Python code. The training data for most LLMs straddles the version cutover; the model has seen both styles and sometimes mixes them in one file. The review checklist for Pydantic-using code includes:


- All imports from `pydantic` only (not `from pydantic import BaseSettings`).
- No `class Config:` (replaced by `model_config = ConfigDict(...)` or `SettingsConfigDict(...)`).
- `@field_validator` not `@validator`; and explicit `@classmethod` decorator.
- `model_dump` not `dict`; `model_validate` not `parse_obj`; `model_validate_json` not `parse_raw`.
- For BaseSettings: import from `pydantic_settings`, not from `pydantic`.


This is a 30-second pre-merge check that saves you from a class of bugs that, once shipped, can be subtle (the v1 method might not exist on a v2 instance, leading to AttributeError at runtime).


## 7.X Exercises


### Concept Check


**Q1.** Compare these two ways of defining the same record type:


```
# Option A
@dataclass(frozen=True, slots=True)
class Point:
    x: float
    y: float

# Option B
class Point(NamedTuple):
    x: float
    y: float
```


What can you do with one that you cannot do with the other? In what situations would you prefer each?


**Answer:** Both create immutable, hashable records with named fields. The differences are subtle.


**Option A (frozen+slots dataclass):**


- Cannot be indexed by position (`Point(1,2)[0]` is an error).
- Cannot be unpacked as a tuple (`a, b = Point(1,2)` is an error).
- Equality is type-aware: `Point(1,2) != Point(1,2)` for a different `Point` class.
- More flexible for inheritance and additional methods.
- Slightly more memory than NamedTuple (still very small with slots).


**Option B (NamedTuple):**


- Can be indexed by position: `Point(1,2)[0]` is `1`.
- Can be unpacked: `a, b = Point(1,2)`.
- Equal to a regular tuple: `Point(1,2) == (1,2)` is True. This is occasionally useful and occasionally a footgun.
- Slightly more compact in memory.
- Slightly faster to construct.
- Less flexible (no rich inheritance, limited customization).


**When to use each:**


- *NamedTuple*: small records that travel like tuples and benefit from being interchangeable with tuples. Function return values with multiple components. Database rows where you want both `.name` and `[0]` access.
- *Dataclass*: records that are "their own type," that benefit from type-disjoint equality, that you might extend with methods, or that participate in dispatch where the class identity matters (e.g., pattern matching on class type).


In modern code, frozen+slots dataclass is the more flexible default. NamedTuple is the right answer when tuple-interoperation is a feature, not a bug.


**Q2.** Why does this raise an error at class-definition time?


```
@dataclass
class Patient:
    name: str
    tags: list[str] = []
```


What is the correct way to give `tags` a default value of an empty list?


**Answer:** The dataclass decorator detects mutable default values and refuses to accept them. The error is:


```
ValueError: mutable default &#x3C;class 'list'> for field tags is not allowed: use default_factory
```


This is Python protecting you from the mutable-default trap (Chapter 2 §2.4 and Chapter 6 §6.6). A mutable default would be shared across all instances of the dataclass, and any instance mutating it would affect every other instance.


The correct way is `field(default_factory=...)`:


```
from dataclasses import dataclass, field

@dataclass
class Patient:
    name: str
    tags: list[str] = field(default_factory=list)
```


`default_factory` is a callable that produces a fresh default value per instance. `list` (without parentheses) is the list class; calling it creates a new empty list. Other common factories: `dict`, `set`, `lambda: []` (equivalent to `list`), or any custom function.


This is one of the small acts of paternalism that the dataclass decorator performs and that the Python community welcomes. The error is at class-definition time, which is much earlier than a bug that would otherwise appear at runtime after many calls have shared the mutable default.


**Q3.** What is the difference between Pydantic's `model_dump()` and `model_dump_json()`?


**Answer:** Both serialize a Pydantic model.


`model_dump()` returns a Python dict. Useful when you want to pass the result to other Python code, modify it before sending, or insert into a logging structure.


`model_dump_json()` returns a JSON-encoded string. Useful when you want to send the model over a network, write to a file, or otherwise produce a text representation. The JSON-encoding step handles types that Python's default JSON doesn't (datetime, Decimal, UUID, enums) using Pydantic's serialization rules.


A subtle difference: `model_dump()` followed by `json.dumps(...)` is not always equivalent to `model_dump_json()`. The latter knows about Pydantic-specific serialization for types like datetime. The former gives you a dict that may contain non-JSON-friendly Python objects (datetimes, Decimals) that `json.dumps` will then choke on unless you provide a custom encoder.


Use `model_dump()` for internal data flow. Use `model_dump_json()` for wire formats.


Both methods accept arguments like `exclude`, `include`, `exclude_none`, `mode` (which can be "python" or "json" for finer control), and `by_alias`.


**Q4.** Aiyana writes a function that accepts any "file-like reader." She does not want to require callers to pass an `io.IOBase` subclass. How should she express the type hint?


**Answer:** Use a `Protocol`:


```
from typing import Protocol

class FileLikeReader(Protocol):
    def read(self, size: int = -1) -> bytes: ...
    def close(self) -> None: ...

def process(reader: FileLikeReader) -> None:
    data = reader.read()
    reader.close()
    ...
```


Now any object with a `read` and `close` method of the right signature can be passed: an actual file, a `BytesIO`, a network socket, a custom wrapper, a mock object in tests. The type checker verifies structural compatibility without forcing callers to inherit from a specific base.


The standard library already has many useful Protocols: `Iterable`, `Iterator`, `Container`, `Sized`, `Hashable`. For *file-like* specifically, there are types in `typing` and `io` that work, but for a custom contract, defining your own Protocol is the Pythonic answer.


A common mistake: using `IO[bytes]` (the typing protocol for binary I/O) as the parameter type. This works but is broader than usually needed; if you only call `.read()`, defining a Protocol with just `.read()` is more honest.


**Q5.** What happens when you pass extra keys to a Pydantic model in v2?


```
class User(BaseModel):
    id: int
    name: str

user = User(id=1, name="Alice", extra_field="ignored?")
```


By default, what does Pydantic do? How can you configure it to behave differently?


**Answer:** By default, Pydantic v2 *ignores* extra keys. The model is created with `id` and `name` populated; `extra_field` is silently dropped. This is the v2 default and matches v1's `extra = "ignore"` behavior.


To change this, configure the model:


```
class User(BaseModel):
    model_config = ConfigDict(extra="forbid")
    id: int
    name: str

User(id=1, name="Alice", extra_field="oops")
# ValidationError: Extra inputs are not permitted: extra_field
```


Three modes:


- `"ignore"` (default): silently drop extra keys.
- `"allow"`: keep extra keys, accessible as `user.__pydantic_extra__`.
- `"forbid"`: raise a ValidationError on any extra key.


For API request validation, `"forbid"` is often the right choice: it catches typos in the request body and prevents silent acceptance of misspelled fields. The default of `"ignore"` is convenient for loose data flow but can hide bugs.


For configuration models, the choice depends: `"ignore"` if you want to be tolerant of unused config keys, `"forbid"` if you want a strict contract.


**Q6.** Distinguish among:


- `dataclass.dataclasses.field(default=5)`
- `dataclass.dataclasses.field(default_factory=lambda: 5)`
- A bare class-body attribute `x: int = 5`


When would you use each?


**Answer:**


- `field(default=5)` is equivalent to the bare `x: int = 5` for immutable values. You would use the `field()` form when you need to specify other field options (like `repr=False`, `compare=False`, `metadata={...}`) along with the default.
- `field(default_factory=lambda: 5)` is overkill for an integer 5 (since 5 is immutable, the bare default is fine). It is the right form when the default is a mutable value or needs to be a fresh object per instance: `field(default_factory=list)` for an empty list per instance.
- The bare `x: int = 5` is the most concise form for an immutable default value. Use this 90% of the time.


The decision hierarchy:


- Default is an immutable literal (int, str, None, tuple)? Bare `= literal`.
- Default is a mutable value (list, dict, set)? `field(default_factory=type)` to get a fresh one per instance.
- You need other field options? `field(default=..., other_option=...)`.
- The default needs computation? `field(default_factory=callable)`.


### Application Problems


**Q1.** Aiyana inherits a function that accepts a dict for clinical-event data and processes it field-by-field with isinstance and key checks. Convert it to use a Pydantic v2 model. Here is the original:


```
def process_event(event):
    if not isinstance(event, dict):
        raise TypeError("event must be a dict")
    if "event_id" not in event or not isinstance(event["event_id"], str):
        raise ValueError("event_id must be a string")
    if not event["event_id"].startswith("E-"):
        raise ValueError("event_id must start with E-")
    if "event_type" not in event or event["event_type"] not in ("admission", "discharge", "lab"):
        raise ValueError("event_type must be one of admission/discharge/lab")
    if "patient_id" not in event:
        raise ValueError("patient_id required")
    # ... etc
    do_processing(event["event_id"], event["event_type"], event["patient_id"])
```


**Answer:**


```
from typing import Literal
from pydantic import BaseModel, Field, ValidationError


class Event(BaseModel):
    event_id: str = Field(pattern=r"^E-")
    event_type: Literal["admission", "discharge", "lab"]
    patient_id: str


def process_event(event_data: dict) -> None:
    try:
        event = Event.model_validate(event_data)
    except ValidationError as e:
        raise ValueError(f"invalid event: {e}") from e
    do_processing(event.event_id, event.event_type, event.patient_id)
```


The Pydantic model collapses thirty lines of manual validation into a declarative class. The error messages are richer (Pydantic names the offending field and rule). The model is self-documenting (the type checker and IDE know the shape).


**AI sub-question.** *"Convert this manual-validation Python function to use a Pydantic v2 BaseModel. The model should declare: event_id (string starting with 'E-'), event_type (one of admission, discharge, lab), patient_id (string). Use the Literal type. Use Field(pattern=...) for the event_id. Use model_validate. Preserve the function's outer interface."* Verify: (1) imports are from `pydantic`, not `pydantic.v1`; (2) `model_validate` not `parse_obj`; (3) `Literal["admission", ...]` for the enumerated type, not a free string; (4) ValidationError is re-raised as ValueError to preserve the caller's contract.


**Q2.** Build a Pydantic v2 `BaseSettings`-derived class that loads database configuration from environment variables. Variables to support: `DB_HOST` (required string), `DB_PORT` (int, default 5432), `DB_USER` (required string), `DB_PASSWORD` (required string, marked sensitive), `DB_SSL` (bool, default True). Use `pydantic_settings`. Add a `connection_string` property that returns a formatted Postgres URL.


**Answer:**


```
from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class DatabaseConfig(BaseSettings):
    model_config = SettingsConfigDict(env_prefix="DB_", env_file=".env", env_file_encoding="utf-8")

    host: str
    port: int = 5432
    user: str
    password: SecretStr
    ssl: bool = True

    @property
    def connection_string(self) -> str:
        scheme = "postgresql"
        ssl_query = "?sslmode=require" if self.ssl else ""
        return (
            f"{scheme}://{self.user}:{self.password.get_secret_value()}"
            f"@{self.host}:{self.port}/postgres{ssl_query}"
        )
```


Notes:


- `BaseSettings` reads from environment variables, prefixed `DB_` (via `env_prefix`).
- `SecretStr` is Pydantic's wrapper for sensitive values: its `__repr__` shows `'**********'` instead of the value, preventing accidental logging.
- `get_secret_value()` is the explicit unwrap, called only where the actual value is needed (the connection string).
- The `connection_string` property assembles a Postgres URL, including the sslmode query parameter when SSL is requested.


**AI sub-question.** *"Build a Pydantic v2 BaseSettings class for database config. Variables prefixed DB_. Fields: host (string), port (int, default 5432), user (string), password (SecretStr), ssl (bool, default True). Add a connection_string property that returns a postgres:// URL using these fields. Use SecretStr for password to avoid accidental logging."* Verify: (1) `from pydantic_settings import BaseSettings, SettingsConfigDict`, not from pydantic; (2) `model_config = SettingsConfigDict(env_prefix=...)`, not `class Config:`; (3) `SecretStr` for the password; (4) `get_secret_value()` when actually using the password.


**Q3.** Design a Protocol that captures the minimal interface needed for the following function:


```
def write_csv_row(writer, row):
    writer.write(",".join(row) + "\n")
    writer.flush()
```


The Protocol should accept any object with the right `write` and `flush` methods. Include type hints on the Protocol and on the function.


**Answer:**


```
from typing import Protocol


class CSVWritable(Protocol):
    def write(self, s: str) -> int: ...
    def flush(self) -> None: ...


def write_csv_row(writer: CSVWritable, row: list[str]) -> None:
    writer.write(",".join(row) + "\n")
    writer.flush()
```


The Protocol declares the two methods the function actually uses, with their expected signatures. `write` accepts a string and returns the number of characters written (the conventional signature for text-mode files). `flush` returns nothing. Any object with these two methods satisfies the Protocol structurally, so the function accepts:


- A regular file opened in text mode.
- A `StringIO`.
- A custom class implementing the right methods.
- A logger wrapper, a network stream wrapper, anything.


The function does not need to know what the concrete type is. The type checker verifies structural compatibility at call sites.


**AI sub-question.** *"Define a Python Protocol that captures the minimal interface needed by a function that writes a CSV row. The function calls writer.write(string) and writer.flush(). The Protocol should reflect just these two methods. Use it as the type hint for the function's writer parameter."* Verify: (1) `Protocol` is imported from `typing`; (2) the methods have `...` as their body (the syntactic marker that this is a Protocol stub); (3) the function uses the Protocol as a type hint, not a base class; (4) no unnecessary extra methods on the Protocol (only what the function actually calls).


**Q4.** Convert a TypedDict to a Pydantic model. The TypedDict is:


```
class PaymentDict(TypedDict):
    amount: float
    currency: str
    customer_id: str
    metadata: dict[str, str]
```


The Pydantic model should add: (a) currency must be a 3-letter uppercase string, (b) amount must be positive, (c) customer_id must start with "cus_", (d) metadata is optional, defaulting to empty dict.


**Answer:**


```
from pydantic import BaseModel, Field, field_validator


class Payment(BaseModel):
    amount: float = Field(gt=0)
    currency: str = Field(pattern=r"^[A-Z]{3}$")
    customer_id: str = Field(pattern=r"^cus_")
    metadata: dict[str, str] = Field(default_factory=dict)

    @field_validator("currency")
    @classmethod
    def currency_uppercase(cls, v: str) -> str:
        return v.upper()
```


Notes:


- `Field(gt=0)` enforces `amount > 0`. Pydantic also supports `ge`, `lt`, `le` for ranges.
- `Field(pattern=r"^[A-Z]{3}$")` ensures currency matches a 3-letter uppercase pattern.
- `Field(pattern=r"^cus_")` ensures customer_id starts with "cus_".
- `Field(default_factory=dict)` provides an empty dict per instance, avoiding the mutable-default trap.
- The validator on currency is a defensive measure: even if the pattern catches lowercase inputs, we additionally `.upper()` the value before saving (in case Pydantic ever loosens its pattern matching).


Alternative without the explicit validator: use `Annotated` with `StringConstraints`:


```
from pydantic import BaseModel, Field, StringConstraints
from typing import Annotated

Currency = Annotated[str, StringConstraints(pattern=r"^[A-Z]{3}$", to_upper=True)]
CustomerId = Annotated[str, StringConstraints(pattern=r"^cus_")]

class Payment(BaseModel):
    amount: float = Field(gt=0)
    currency: Currency
    customer_id: CustomerId
    metadata: dict[str, str] = Field(default_factory=dict)
```


This is the more idiomatic Pydantic v2 style for reusable constrained types.


**AI sub-question.** *"Convert this TypedDict to a Pydantic v2 BaseModel: PaymentDict with fields amount, currency, customer_id, metadata. Add: amount > 0, currency matches 3-letter uppercase regex (use Field(pattern=...)), customer_id matches '^cus_', metadata defaults to empty dict (use default_factory)."* Verify: (1) `Field(gt=0)` for the positive constraint; (2) regex patterns are correct; (3) `default_factory=dict` not `default={}`; (4) no v1 `Config` class anywhere.


### Think Deeper


**Q1.** The chapter argues that modern Python should default to *data containers* (dataclasses, Pydantic, TypedDict) rather than classical OOP classes. Argue against this stance: under what circumstances should new code default to writing a full class with methods and inheritance, not a dataclass? Give a concrete example.


**Answer:**


The stance is largely correct, but it has exceptions where defaulting to a full class is right.


**Framework participants.** Web frameworks (Django, Flask, FastAPI), ML frameworks (PyTorch, TensorFlow), GUI frameworks (Tkinter, PyQt) define the contract for *classes*. A Django model is a class that inherits from `django.db.models.Model`. A PyTorch module is a class that inherits from `nn.Module`. A FastAPI dependency might be a class. In these cases, you are not "defaulting to a class"; you are *required* to write a class because the framework dispatches on class identity and walks `__init_subclass__` hooks.


**State machines.** A type whose central purpose is to hold state and provide methods that transition the state (a parser, a session, a connection pool, an iterator) is naturally class-shaped. The state lives on `self`; the methods are bound; the lifecycle of the object is meaningful. A dataclass with a few methods can work but feels like "data with bolted-on behavior" rather than "an object that does a thing."


**Concrete example.** A websocket connection wrapper:


```
class WebSocketSession:
    def __init__(self, url: str):
        self.url = url
        self.connection = None
        self.outgoing_queue = deque()
        self.state = "disconnected"

    async def connect(self):
        self.connection = await aiohttp.ClientSession().ws_connect(self.url)
        self.state = "connected"

    async def send(self, message: str):
        if self.state != "connected":
            self.outgoing_queue.append(message)
        else:
            await self.connection.send_str(message)

    async def close(self):
        if self.connection:
            await self.connection.close()
        self.state = "closed"
```


This is the right shape: a class with state and lifecycle methods. Could it be a dataclass with methods? Technically yes, but the dataclass decorator does not add value here (no auto-`__repr__` of a connection object is useful, no auto-`__eq__` makes sense for a session). It would just be a class with a `@dataclass` decoration that you do not use. The plain class is more honest.


**The stance still holds.** Both these exceptions are *cases where the type's central purpose is behavior, not data*. For everything else (records, configurations, API payloads, computed values, value types), data containers are the right default. The Pythonic rule is: ask whether the type is *fundamentally a record*; if yes, dataclass/Pydantic; if no, regular class.


**Q2.** Pydantic v2 is dramatically faster than v1 (5-20x in common cases). What were the design choices behind v1 that v2 had to break to achieve this speed? What was lost in the migration, and was the migration worth it for the ecosystem?


**Answer:** Pydantic v1 was written in pure Python, with validation logic implemented in Python class methods. Each model instance, on construction, walked the field list in Python, performed type checks in Python, executed validators in Python. The dispatch overhead per field was significant; for models with many fields or instances created in tight loops (e.g., parsing a stream of API requests), the overhead dominated the workload.


Pydantic v2's central architectural change is *moving the validation core to Rust*. The library compiles each model definition into a Rust validation schema at class-definition time. At runtime, validation runs through the Rust core, with Python only invoked for custom validators. The result is a 5-20x speedup on common workloads.


To enable this, v2 had to break several API conventions of v1:


- *Validators must be more explicit.* In v1, `@validator("field")` was loose; in v2, `@field_validator("field")` with `@classmethod` is required, because the Rust core needs to know exactly what is a validator and what is not.
- *Config moved to `model_config`.* v1's `class Config:` was a Python introspection trick; v2's `model_config = ConfigDict(...)` is a typed attribute that maps directly to Rust configuration structs.
- *Method names changed.* `.dict()` -> `.model_dump()`, etc. The renaming makes Pydantic's API distinct from Python's built-in dict (so `model_dump` cannot be confused with a generic serialization method) and gives the Rust core unambiguous entry points.
- *BaseSettings split out.* v1 had `BaseSettings` in the main package; v2 moved it to `pydantic-settings` because it has different needs and a different evolution cycle.


**What was lost.** Some flexibility. v1's loose validator decorators allowed clever introspection tricks that v2 disallows. v1's `class Config:` pattern was easier to override dynamically. The migration churn was real: every Pydantic-using codebase had to update imports, decorators, method calls, and config.


**Was it worth it?** Yes, overwhelmingly. The 5-20x speedup is felt in production: a FastAPI service that uses Pydantic for every request, every response, every config value sees direct latency improvements. The richer error messages are a quality-of-life improvement. The discriminated-union support (better in v2) opens up patterns that were awkward in v1. The migration was painful for 6-12 months, and then the ecosystem stabilized on v2 and moved on. The v1-vs-v2 confusion that LLMs still emit (and that this chapter's sidebar examined) is the lingering tax; for new code written in 2026, the choice is clear.


**Q3.** Imagine writing a new Python type system. You can choose between *structural typing* (Protocols, duck-typing-as-checked-by-tooling) and *nominal typing* (classes, ABC, isinstance). Argue that one is generally better for a dynamic language like Python; argue that both have their place. State your own view on the right balance.


**Answer:**


**Structural typing is better.** A dynamic language's *strength* is flexibility: you can pass any object that behaves the right way, without forcing it to inherit from a specific base class. Structural typing makes this discipline checkable. The type checker verifies that the object has the right shape, without imposing the inheritance hierarchy that nominal typing requires. This is what makes Python's `Protocol` powerful: you can have a function that accepts "anything that walks like a duck," and the type checker holds you to that, but you do not have to coerce all the ducks to inherit from `class Duck:` at the source. For a dynamic language, structural typing is the natural fit.


**Both have their place.** Nominal typing has real advantages: stronger contracts, easier reflection, clear documentation through inheritance hierarchies. When the type's identity matters (Django model, PyTorch module, exception class), nominal typing is the right choice. Pattern matching on class identity (`case Click(...)`) relies on nominal typing. The standard library uses ABCs (`abc.Sequence`, `abc.Mapping`) to declare hierarchies of capability. For interfaces with stable, well-known names that the ecosystem coordinates around, nominal is better.


**Own view.** The right balance in Python is the current one: *nominal by default, structural where it earns its keep*. Use classes for types with identity. Use Protocols for interfaces. Use ABCs for type-system-recognized capabilities. Use `isinstance` checks for runtime dispatch. Use type hints with Protocols for flexible function signatures.


The current Python type system supports this hybrid cleanly: `@runtime_checkable` Protocols let you use isinstance against a Protocol when needed; ABCs let you formalize the "isinstance" contract; structural Protocols let you describe minimal interfaces without forcing inheritance. The 2026 working Python programmer has all these in their vocabulary and uses each where it fits. This is exactly the *hybrid* Chapter 3 named: duck typing in interior code, nominal types and Protocols at boundaries.


The error mode is being dogmatic in either direction. "Use Protocols for everything" leads to interfaces too small to be useful contracts. "Use ABCs for everything" leads to forcing class hierarchies on objects that should be free to duck-type. Pythonic is hybrid, and the type system supports the hybrid.


**Q4.** *Compare to another language.* Java 14+ introduced *records*: `record Point(int x, int y) {}` compiles to an immutable class with `equals`, `hashCode`, `toString`, accessors. Python's analog is `@dataclass(frozen=True, slots=True)`. Pydantic's `BaseModel` is a third option with validation. Pick one Java-record use case (a JSON DTO crossing an HTTP API boundary) and explain, in ~250 words, why Python in 2026 splits this into *two* types (Pydantic at the boundary, dataclass for the interior) where Java uses one, and what the Python world gains and loses from that split.


**Answer (model exemplar):**


Java's `record` is one type doing two jobs: it is both the *deserialization target* of the HTTP JSON body and the *internal value object* that the service code passes around. Java's type system + Jackson (or Spring's reactive deserialization) does the validation work at the boundary; the same `record` then flows internally with no further ceremony.


Python in 2026 splits the role deliberately. At the API boundary, a `Pydantic BaseModel` validates: `event_type` must be one of five Literal strings; `patient_id` must match a regex; `age` must be in `[0, 150]`. The validation is *eager*: at the moment the JSON is parsed, every field is checked, and a `ValidationError` is raised with field-by-field detail if anything is wrong. Pydantic is also doing JSON-schema generation for OpenAPI docs, serialization (`model_dump_json`), and ORM-row construction (`model_validate(row, from_attributes=True)`) — work Java tends to split across Jackson + Springdoc + Hibernate + MapStruct.


Once data has passed through the Pydantic boundary, the internal type is often `@dataclass(frozen=True, slots=True)` — a fixed-shape immutable record with no validator chain, no JSON-schema machinery, no `.model_dump()` overhead. The interior trusts that data has already been validated; it pays only for what it uses (field access).


**What Python gains:** validation work concentrated at the trust boundary; interior code that is leaner and faster (slots, no validator walks); the freedom to evolve the *internal* type without breaking the *external* contract (or vice versa). The same domain concept can have different boundary and interior shapes if needed.


**What Python loses:** two type names where Java has one; the conversion step (`InternalEvent.from_pydantic(api_event)`) is per-shape boilerplate. SQLModel collapses this back into one type when the boundary and storage shapes match, at the cost of carrying validation overhead into ORM rows.


The trade is contextual. For services where validation, serialization, and storage have the same shape, SQLModel (or even raw Pydantic) is fine. For services where they diverge (different audit fields, different precision, different denormalizations), the Python pattern of "Pydantic at the boundary, dataclass for the interior" is what matures into clean code. Java records collapse this trade in favor of "one type"; Python expresses the trade explicitly.


---


## Chapter Summary


Modern Python is *data-shaped*. The 2026 default for record types is `@dataclass`. The 2026 default for boundary validation is Pydantic v2. The 2026 default for typed dicts is `TypedDict`. The 2026 default for tiny immutable records is `NamedTuple`. The 2026 default for interfaces is `Protocol`. Classes with methods are reserved for state machines, framework participants, and the rare cases where behavior really lives with data.


We saw the dataclass decorator with its options (frozen, slots, kw_only), the `field` factory for mutable defaults, the `__post_init__` hook for invariants. We saw Pydantic v2's model definition, field and model validators, discriminated unions, BaseSettings for environment-driven config. We saw Aiyana's HIPAA-aware ClinicalEvent model as a real example of boundary validation with cross-field rules.


We dissected a Pydantic v1+v2 mixed artifact, marking every drift. The pattern (Thread C lie #2, version drift) is one of the most common AI-generated bugs in 2024-2026 Python; the review checklist for Pydantic code includes a quick scan for v1 idioms. Catch them at review time, not at runtime.


We saw `Protocol` as the Pythonic way to express "anything that has these methods," with the type checker verifying structural compatibility at call sites. The decision matrix at the end gives you a one-page chart for choosing the right container.


Chapter 8 turns to the module system: how `import` works, the modern src/ layout, circular imports and how to avoid them, the `if __name__ == "__main__":` idiom from first principles, and the modern `importlib.resources` and `importlib.metadata` APIs that replaced the older `pkg_resources` patterns.

© Socratopia — socratopia.app← PreviousControl Flow, Functions, and Functional PythonNext →Modules, Packages, and the Import System•*Mixed Pydantic v1/v2 code is one of the most common AI-generated bugs of this era — want to dissect Aiyana's ClinicalEvent model together as practice?

Download FreeSocratopia · No reading required · No language barrier