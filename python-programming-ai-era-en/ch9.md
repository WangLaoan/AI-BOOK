# Chapter 8: Modules, Packages, and the Import System


The first time you write `import os` in a Python file, you trigger one of the most carefully designed pieces of machinery in the standard library: the import system. The system locates a Python file (or a package's `__init__.py`), executes it, builds a module object, and binds the name `os` in your current namespace to that object. It caches the result so subsequent `import os` calls return the same module. It handles relative imports, namespace packages, compiled modules, frozen modules, and a long tail of edge cases that you almost never have to think about.


You almost never have to think about it because the system works. You hit it about once a year, usually when you have a circular import, and then you remember that imports are not magic and there is structure to learn.


This chapter is that structure. We will see what `import` actually does, the canonical project layout in 2026 (`src/`-based, `pyproject.toml`-driven), how `__init__.py` works, how to resolve circular imports, the `if __name__ == "__main__":` idiom, and the modern `importlib.resources` and `importlib.metadata` APIs that replaced the older `pkg_resources` patterns. We will also see Thread C lie #1 (hallucinated APIs) in its packaging-and-import form: AI tools generate imports for libraries with old paths, renamed paths, or paths that never existed.


## 8.1 What `import` Actually Does


When you write `import foo`, Python does roughly this:


1. Check `sys.modules` (a dict caching all already-imported modules) for `foo`. If found, bind the local name `foo` to the cached module and return.
2. Walk `sys.path` (a list of directories) looking for a file matching `foo`: `foo.py`, or `foo/__init__.py`, or a compiled `.pyc`, or a C-extension `.so`.
3. Found the file. Create a new module object. Set its `__name__` to `"foo"` and several other dunder attributes (`__file__`, `__package__`, `__loader__`, ...).
4. Execute the file's contents *in that module's namespace*. Every `def`, `class`, and top-level assignment populates the module's attribute dict.
5. Store the populated module in `sys.modules["foo"]`.
6. Bind the local name `foo` in the importing module to this module.


The key insight: **`import` runs the imported module's code top to bottom, exactly once per Python process**. Subsequent `import foo` calls in the same process just look up the cached module; they do not re-execute the file. This is why circular imports can be subtle: if module A imports module B and module B (during its top-level execution) tries to import A, Python finds A in `sys.modules` (because the import has *started*) but A's module object is only *partially populated* (we're still executing A's top-level code). B then proceeds with a partial A, which may or may not work depending on what B is trying to access.


The `from foo import bar` form does step 1-6 above (importing `foo` as a side effect), then *also* binds the local name `bar` to the attribute `foo.bar`. The `import foo as f` form binds `f` instead of `foo`. The `from foo import bar as b` form binds `b` to `foo.bar`. All are convenience syntaxes around the same underlying machinery.


## 8.2 The Module Search Path


`sys.path` is a list of directories Python searches when looking for a module. At interpreter startup, Python populates `sys.path` from:


1. The directory containing the script being run (or empty string for the REPL, meaning current directory).
2. The `PYTHONPATH` environment variable, if set.
3. The standard library paths (built into the interpreter).
4. The site-packages directory of the current virtual environment (or system site-packages if no venv).


You can inspect `sys.path` at runtime:


```
import sys
for p in sys.path:
    print(p)
```


You can also *modify* it (`sys.path.insert(0, "/some/dir")`), but this is rarely a good idea. The right way to make your code findable by Python is to *install* it (with `pip install -e .` or `uv sync` in a project), not to mess with sys.path. The latter is the source of countless bugs where code works on one machine and breaks on another.


## 8.3 The Modern `src/` Layout


A 2026 Python project has this canonical layout:


```
my-project/
├── pyproject.toml
├── src/
│   └── my_project/
│       ├── __init__.py
│       ├── main.py
│       └── utils.py
├── tests/
│   ├── test_main.py
│   └── test_utils.py
└── README.md
```


The package itself (the Python code) lives under `src/my_project/`. The tests live under `tests/`. The `pyproject.toml` at the root tells the build system where to find the package and configures all the tools (uv, Ruff, pytest, pyright).


Why `src/`? It enforces a discipline: the package is *installed* into the environment, not run directly from the project root. This catches a class of bugs where your code accidentally imports something from the project root that would not be available in a real installation. With `src/`, you cannot accidentally `import my_project` from the project root; you must install the package first. Tests run against the installed version, which is what users will see.


The pre-src/ layout (package directory at the root) is still common and still works. The `src/` layout is more strict and is the recommended modern style; many style guides and most new tooling recommend it.


## 8.4 `__init__.py` and Packages


A *package* is a directory containing an `__init__.py` file. The directory's name is the package name. Importing the package executes `__init__.py`, just like importing a module.


```
my_project/
├── __init__.py          # makes my_project a package
├── core/
│   ├── __init__.py      # makes my_project.core a sub-package
│   ├── parser.py
│   └── validator.py
└── utils.py
```


You can now `from my_project.core.parser import parse` or `from my_project import utils`.


`__init__.py` can be empty (just declaring that the directory is a package) or it can have content. Common patterns:


- **Re-exports.** Promote nested names to top-level:


```
# my_project/__init__.py
from my_project.core.parser import parse
from my_project.core.validator import validate

__all__ = ["parse", "validate"]
```


Now users can `from my_project import parse` instead of `from my_project.core.parser import parse`.


- **Version declaration.**


```
# my_project/__init__.py
__version__ = "1.2.0"
```
- **Conditional imports for optional dependencies.**


```
try:
    from my_project.experimental import beta_feature
except ImportError:
    beta_feature = None
```


Avoid heavy work in `__init__.py`: every import of the package pays the cost. If you have expensive setup, defer it to function calls.


The `__all__` list controls what `from my_project import *` imports. If `__all__` is defined, only the listed names are imported by the wildcard form; if not defined, every name not starting with `_` is imported. Wildcard imports are discouraged in production code; `__all__` is mostly useful for documenting the public API and helping `__init__.py` re-exports.


### Namespace packages (PEP 420)


A *namespace package* is a directory *without* `__init__.py`. Python 3.3+ supports these: multiple directories on `sys.path` can contribute to the same package namespace, useful for plugin systems and large monorepo-style projects. Most application code does not need namespace packages; they are a tool for specific patterns. The simpler rule for everyday work: put `__init__.py` in your package directories.


## 8.5 Relative vs Absolute Imports


Two ways to import within a package:


**Absolute imports** use the full dotted path from the top-level package:


```
# In my_project/core/parser.py:
from my_project.core.validator import validate
from my_project.utils import helper
```


**Relative imports** use leading dots to refer to the package hierarchy:


```
# In my_project/core/parser.py:
from .validator import validate        # same sub-package
from ..utils import helper             # parent of sub-package
```


`.` is the current package; `..` is the parent. Each additional dot goes up one level.


Both forms work and produce the same result. The community is split on which to prefer:


- **Absolute imports** are more explicit and harder to mis-read. They survive cut-and-paste between files (a relative import from `core/parser.py` and `core/validator.py` look different even if importing the same thing).
- **Relative imports** are more concise and make refactoring easier (renaming the top-level package does not require updating every internal import).


The 2026 stance: use absolute imports for clarity, especially at the top level of files. Use relative imports for tightly-coupled internal imports within a sub-package. Most style guides (Google's, the `ruff` defaults) lean toward absolute imports; PEP 8 explicitly notes that "Explicit relative imports are an acceptable alternative" for the within-a-package case.


## 8.6 Circular Imports and How to Avoid Them


A circular import happens when module A imports module B, and module B imports module A. Python's `import` machinery handles this gracefully (you get a partial module rather than infinite recursion), but the partial module may cause confusing errors:


```
# a.py
from b import b_function
def a_function():
    return b_function()

# b.py
from a import a_function    # b is imported by a, which is currently being executed
def b_function():
    return "hello"
```


If you run `import a`, Python starts executing `a.py`. It hits `from b import b_function`, which triggers an import of `b`. `b.py` begins executing; it hits `from a import a_function`. Python sees `a` in `sys.modules` (the import started), gets the partial `a` module, and tries to access `a.a_function`. But `a_function` has not been defined yet (we're still on line 1 of `a.py`), so the import fails with `ImportError: cannot import name 'a_function' from partially initialized module 'a'`.


Fixes, in order of preference:


1. **Restructure to remove the cycle.** Often the right fix: the two modules are too tightly coupled. Extract the shared functionality to a third module that both import.


2. **Import locally inside the function.** Instead of importing at the top of the file, import inside the function that needs it:


```
# b.py
def b_function():
    from a import a_function   # imported at call time
    return a_function()
```


The import happens when `b_function` is called, by which time `a` is fully loaded. This works but is a bit of a code smell; if you find yourself doing this often, the modules are probably too tightly coupled.


3. **Use `if TYPE_CHECKING:` for type hints only.** If the only reason for the circular import is to use a type from the other module in a type hint:


```
from typing import TYPE_CHECKING
if TYPE_CHECKING:
    from a import SomeType   # only imported when running a type checker

def b_function(x: "SomeType") -> None:    # quoted because not imported at runtime
    ...
```


The type checker (pyright, mypy) sees the import and resolves the type; at runtime, the import does not happen. We cover this fully in Chapter 11.


4. **Import the module, not the names.** Sometimes the cycle is in the *names* being imported, not the *modules*. Instead of `from a import a_function`, write `import a` and access `a.a_function` when needed. This often resolves the issue because module objects can have circular references but name binding happens later.


The fundamental insight: a circular import is a *symptom*, usually of code that should be reorganized. Treat it as feedback about your module structure, not as a wall to fight with.


### Wen on circular-import-as-design-smell


Wen Park, on a recent OSS PR review for her own library:


> *The contributor "fixed" the circular import between `core/cache.py` and `core/policy.py` by moving `from .policy import Policy` inside the function body of `core/cache.py`. The cycle is broken at runtime, but it's not really broken — every call to that function still pays an import-lookup overhead, and the modules remain conceptually entangled. The actual fix is to look at why `cache` needs `policy` and why `policy` needs `cache`. After 20 minutes I figured it out: `policy.evaluate(...)` was calling back into `cache.get(...)` to decide expiration. That dependency is reasonable, but the inverse — `cache.set(...)` consulting `policy.allowed(...)` — wasn't necessary; it was a convenience that crept in over three years of small additions. I extracted that one method into `core/admission.py`, made it depend on `policy` but not on `cache`, and the cycle dissolved. The PR became a 40-line cleanup that removed three TYPE_CHECKING blocks and made the module graph a clean tree.*


The pattern: a circular import is almost always pointing at a too-tight coupling that has accumulated. The local fix (move-the-import) papers over the smell; the structural fix (extract a third module that both can import) leaves the codebase healthier. Wen's review reflexively reaches for the structural fix because her library is going to be maintained for years.


## 8.7 The `if __name__ == "__main__":` Idiom


You see this at the bottom of many Python files:


```
def main():
    ...

if __name__ == "__main__":
    main()
```


What is it doing?


When Python runs a script (`python script.py`), the script's `__name__` attribute is set to `"__main__"`. When Python imports a module (`import script`), the module's `__name__` is set to the module's full dotted name (`"script"`). The idiom checks which one we are in: "if this file is being run directly, call `main`; if it is being imported, do not."


The pattern lets a file double as both a *library* (importable, with functions and classes for callers to use) and a *script* (runnable directly, with a main entry point). Importing the file does not trigger the script's main behavior; running the file does.


In `src/` layout projects, you usually don't write `if __name__ == "__main__":` in the package's source files. Instead, you define a console script in `pyproject.toml`:


```
[project.scripts]
my-tool = "my_project.main:main"
```


This creates a `my-tool` command in the environment that calls `my_project.main:main`. Users get a real CLI command, not "`python -m my_project.main`."


For ad-hoc scripts and small tools, the `if __name__` idiom is still common and useful. For packages, prefer console scripts.


A related idiom: `python -m my_package` executes `my_package/__main__.py`. This is the pattern used by many CLI tools (`python -m pip`, `python -m venv`, `python -m http.server`). To make your package runnable this way, write a `__main__.py` inside it:


```
# my_project/__main__.py
from my_project.main import main
main()
```


Users can then `python -m my_project` to run it.


## 8.8 `importlib.resources` and `importlib.metadata`


Two modern standard-library APIs that replaced older `pkg_resources` patterns.


### `importlib.resources`


For accessing data files (templates, JSON schemas, images, configuration defaults) that ship with your package:


```
from importlib.resources import files

# Access a file packaged inside my_project/data/schema.json
schema_text = files("my_project.data").joinpath("schema.json").read_text(encoding="utf-8")
```


The `files()` function returns a Traversable object representing the package's data directory. From there you can `.joinpath()` to a specific file, then `.read_text()`, `.read_bytes()`, or use it as a context manager for reading streams.


This API works whether your package is installed from PyPI, run from source, or shipped inside a zip file. The old pattern of `os.path.join(os.path.dirname(__file__), "data", "schema.json")` works for source installs but breaks for zip-installed packages and is brittle in other ways. `importlib.resources` is the modern correct way.


To include data files in your package, declare them in `pyproject.toml`:


```
[tool.setuptools.package-data]
"my_project" = ["data/*.json", "templates/*.txt"]
```


(Or use the equivalent for whichever build backend you use.)


### `importlib.metadata`


For reading metadata about installed packages (versions, entry points, requirements):


```
from importlib.metadata import version, distributions, entry_points

version("numpy")            # "2.1.0" or similar
[d.metadata["Name"] for d in distributions()]   # list of all installed packages
entry_points(group="console_scripts")    # all registered console scripts
```


For getting your own package's version:


```
# my_project/__init__.py
from importlib.metadata import version
try:
    __version__ = version("my-project")    # the PyPI name, dash not underscore
except PackageNotFoundError:
    __version__ = "0.0.0-dev"
```


The PyPI name (with dashes) is what `importlib.metadata` expects; the Python module name (with underscores) is what `import` uses. They are usually different.


The old `pkg_resources.get_distribution` and `pkg_resources.iter_entry_points` patterns are deprecated in 2026 in favor of `importlib.metadata`. The new API is faster, has no setuptools dependency at runtime, and is in the standard library.


## 8.9 Editable Installs


When you are developing a package and want changes to the source to be visible without reinstalling, use an *editable install*:


```
uv pip install -e .
# or with regular pip:
pip install -e .
```


The `-e` (editable) flag installs the package in a way that points back at the source directory. Edits to the source are immediately reflected when you re-import (or restart the interpreter). This is the standard workflow for developing a library.


`uv sync` does this automatically for a project with a `pyproject.toml` and a `src/` layout: the package itself is installed editable; the dependencies are installed normally. You almost never have to think about it.


## 8.10 AI Collaboration Sidebar: Morning Checklist for Imports


This sidebar is the *morning checklist* format. Five things to verify in any AI-generated import block before merging.


**1. Are the import paths real?** LLMs occasionally hallucinate imports (`from langchain.chains import LLMChain` when the path is now `from langchain_core.chains import LLMChain`; `from pydantic import BaseSettings` when v2 moved it to `pydantic_settings`). Verify by running `python -c "from path import name"` against the actual installed package. If the import fails, the LLM was wrong; rewrite.


**2. Are the versions consistent?** Mixing Pydantic v1 and v2 idioms (Thread C lie #2). Mixing Python 3.10 union syntax (`int | None`) with Python 3.8 codebases. Mixing FastAPI's modern Annotated-Depends syntax with the older Depends() form. Each library has versions; check that the imports are consistent with the version pinned in `pyproject.toml`.


**3. Are absolute imports used at the top level?** Modern style favors absolute imports (`from my_project.core import x`) over relative (`from .core import x`) for top-level files. Relative imports are fine inside a sub-package; mixing them randomly is a sign of cut-and-paste origin. Ruff has a rule (`TID252`) that can enforce this consistency.


**4. Are unused imports flagged?** Ruff's `F401` rule flags unused imports. AI-generated code often imports more than it uses (it imports speculatively, anticipating future need). Remove the unused ones before merging; they slow down import time and clutter the namespace.


**5. Are imports grouped in the standard order?** PEP 8 specifies three groups: standard library, third-party, first-party (your own package). Each group separated by a blank line. Ruff's `I001` rule sorts imports automatically. AI-generated code sometimes interleaves; let Ruff fix it on save.


Five checks. None takes more than 10 seconds. Together they catch the vast majority of import-related issues before they reach review.


## 8.X Exercises


### Concept Check


**Q1.** What is the output, and why?


```
# a.py
print("a: top of file")
from b import b_value
print(f"a: b_value is {b_value}")

# b.py
print("b: top of file")
from a import a_value
print(f"b: a_value is {a_value}")
a_value = 1
b_value = 2

# (no other code)
```


If you run `python a.py`, trace the execution order and explain the error (if any).


**Answer:** Running `a.py`:


1. Python sets `__name__ = "__main__"` and starts executing `a.py`.
2. First line: prints `a: top of file`.
3. Next: `from b import b_value`. Python imports `b`, which means executing `b.py` to populate the `b` module.
4. `b.py` first line: prints `b: top of file`.
5. `b.py` next: `from a import a_value`. Python looks up `a` in `sys.modules`. This is the subtle part: the script `a.py` was registered there as `"__main__"`, *not* as `"a"`, because Python sets `__name__ = "__main__"` for the script you actually invoked. So `from a import a_value` triggers a *fresh* import of `a.py` as a separate module called `a`, distinct from the `"__main__"` entry already in progress.
6. The fresh import of `a.py` starts executing. It prints `a: top of file` (again).
7. The fresh `a.py` then does `from b import b_value`. Python looks up `b` in `sys.modules`. `b` is there (we started loading it at step 3), but its module is only partially populated.
8. The partial `b` module is queried for `b_value`. `b_value` has not yet been assigned (it is on the last line of `b.py`, which we have not reached). This raises `ImportError: cannot import name 'b_value' from partially initialized module 'b'`.


The error propagates back through both imports and `a.py` (as `__main__`) crashes with ImportError.


The fix is to restructure. The cleanest fix: move shared values to a third module that both `a` and `b` import.


This is a contrived example, but the pattern (a script imports a module that imports back) is one of the most common circular-import bugs in real Python projects. The hint that this is a script and not a properly-imported module (the `__main__` vs `a` distinction) is what bites.


**Q2.** Explain the difference between:


```
import os
import os as operating_system
from os import path
from os import path as p
from os.path import join
```


What does each one bind in the importing module's namespace?


**Answer:**


- `import os`: binds the name `os` in the local namespace; the value is the `os` module object.
- `import os as operating_system`: imports `os` (executes `os.py` if not cached), then binds the name `operating_system` to the module. The local namespace has `operating_system`, not `os`.
- `from os import path`: imports `os`, then binds the local name `path` to the *attribute* `os.path`. The local namespace has `path`, not `os`.
- `from os import path as p`: same as above but the binding is named `p`.
- `from os.path import join`: imports `os.path` (which is itself a sub-module), then binds `join` to `os.path.join`. The local namespace has `join` only.


All of these *load* and execute the `os` module (and `os.path`); the difference is what gets bound locally. The cache (`sys.modules`) ensures that repeated imports of `os` do not re-execute the file; only the binding step differs.


A subtle point: `from os import path` binds `path` to whatever `os.path` is *at the time of the import*. If `os.path` is later reassigned (a rare but possible operation), the local `path` does not change.


**Q3.** Why does Python convention put data files in `my_project/data/` and access them via `importlib.resources`, rather than constructing a file path with `os.path.dirname(__file__)`?


**Answer:** The `os.path.dirname(__file__)` pattern works for *source* installs (where the package is a directory of `.py` files on the filesystem) but breaks for:


1. **Zip-installed packages.** Python supports importing from zip files (`.egg`, certain `.whl`-zipped installs, frozen apps with PyInstaller). When the package is inside a zip, `__file__` may be a path *inside* the zip, which is not a regular filesystem path. `os.path.dirname(__file__)` returns a path that does not exist as a filesystem location, and `open(...)` on the resulting path fails.
2. **Read-only installs.** Some installations (Docker images, certain shared installations) install the package read-only. Code that assumes the package directory is writable will fail.
3. **Editable installs.** `pip install -e .` and `uv pip install -e .` create installations where the package source is in one location and the installed metadata is in another. `__file__` points at the source, which is what you want for reading data, but the indirection can confuse code that walks the directory structure.


`importlib.resources.files("my_project.data")` abstracts all of these. The library knows how the package is installed and returns a `Traversable` object that you can read from regardless of whether the source is on disk, inside a zip, or elsewhere. For a 2026 Python project, this is the standard way to access bundled data; the `__file__` pattern is legacy and brittle.


**Q4.** A teammate says: "I use `from my_package import *` for convenience." What is wrong with this practice, and what are the alternatives?


**Answer:** Star-imports are widely considered bad practice because:


1. **They pollute the namespace.** Every public name from the package becomes a local name, including ones you do not use. This makes the file's namespace bigger and harder to reason about.
2. **They shadow built-ins or local names without warning.** If `my_package` exports a name `list`, your local `list` (the builtin) is now shadowed. Subtle bugs ensue.
3. **They break IDE and type-checker analysis.** Tools can no longer tell where a name came from. `IsNotFound`, used somewhere in your code, comes from... which star-imported module?
4. **They make refactoring fragile.** If the package later renames or removes a name, your code breaks silently (the name is just gone from the local namespace, but you don't know which import was supposed to provide it).
5. **They make code review harder.** A reviewer cannot tell at a glance what names a file is using from where.


Alternatives:


- **Named imports.** `from my_package import name1, name2, name3`. Explicit, greppable.
- **Module import.** `import my_package` then `my_package.name1`. Most explicit, slightly verbose.
- **Aliased imports.** `import numpy as np`. Conventional for some heavily-used libraries (numpy as np, pandas as pd, matplotlib.pyplot as plt). Short while still explicit.


The only reasonable use for star-imports is in interactive REPL sessions or in `__init__.py` for re-exports (and even there, named imports plus `__all__` are clearer). Ruff and most style guides flag star-imports outside of these niches.


**Q5.** What happens when you do `import foo` twice in the same Python process?


**Answer:** The second `import foo` is essentially free. Python checks `sys.modules`, finds `foo` already cached, and just binds the local name to the cached module. The file `foo.py` is *not* re-executed; the cached module object is reused.


This caching has practical consequences:


- **Side effects in module top-level code happen once.** If your module prints a banner at import, the banner prints once, not every time someone imports.
- **Module-level state is shared.** If your module has a `_cache = {}` at top level, every importer sees the same cache. This is sometimes useful (a singleton-like pattern) and sometimes a footgun (tests can pollute the cache).
- **Reloading is unusual.** To force a re-execution of a module, use `importlib.reload(module)`. This is rare in production code; it is sometimes used in Jupyter notebooks to pick up code changes without restarting the kernel. It is *not* recommended for general use because reloading a module does not update objects already imported from it, leading to confusing state.


The cache also means circular imports do not loop forever: each module is only ever started once; the second import returns the partial module object.


For testing purposes, the standard pattern is to use `pytest`'s fresh-process-per-test (or at least fresh-module-state-per-test). Tools like `pytest`'s `monkeypatch` and `unittest.mock` let you patch imports without modifying module state.


**Q6.** Compare the modern src-layout project with the older flat-layout. What does src-layout protect against?


**Answer:**


**Flat layout (older):**


```
my_project/
├── my_package/
│   └── __init__.py
├── tests/
└── setup.py
```


**src-layout (modern):**


```
my_project/
├── src/
│   └── my_package/
│       └── __init__.py
├── tests/
└── pyproject.toml
```


The difference looks small. The src-layout protects against a subtle class of bug: when you run a test from the project root, the current directory (`.`) is implicitly on `sys.path`. In the flat layout, this means `my_package` is importable from the current directory *without being installed*. Your tests run against the source directly, which is sometimes what you want and sometimes what you don't.


In particular, the flat layout lets you write code that *happens* to work in the test environment because it accesses files relative to the current directory, or because it depends on a `conftest.py` at the project root that does not exist after installation. The tests pass; the install fails; users complain.


In the src-layout, the package is not at the project root, so it cannot be accidentally imported from the current directory. You must install it first (`uv sync` or `pip install -e .`). The tests then run against the installed version, exactly like users will see. Discrepancies between "works in dev" and "works after install" are caught early.


The src-layout also makes some tooling cleaner: tools that scan for top-level Python files don't accidentally pick up your package's source as tests; the project root is purely metadata and tests; the package is clearly separated.


The cost of the src-layout: one extra directory level, slightly more typing in path references. The benefit: a real discipline that pays off in the long term. Most modern Python guides recommend src-layout for new projects.


### Application Problems


**Q1.** You have a project with this layout:


```
my-project/
├── pyproject.toml
└── src/
    └── data_pipeline/
        ├── __init__.py
        ├── ingestion.py
        ├── transform.py
        └── output.py
```


`ingestion.py` defines `class Ingester`. `transform.py` defines `class Transformer`. `output.py` defines `class OutputWriter`. The `__init__.py` is currently empty. Modify `__init__.py` so that users can write:


```
from data_pipeline import Ingester, Transformer, OutputWriter
```


Without ever having to know the internal module names. Include `__all__` for clarity.


**Answer:**


```
# src/data_pipeline/__init__.py
"""Data pipeline: ingest, transform, and output structured records."""

from data_pipeline.ingestion import Ingester
from data_pipeline.transform import Transformer
from data_pipeline.output import OutputWriter

__all__ = ["Ingester", "Transformer", "OutputWriter"]
```


The imports promote the three classes to the package's top-level namespace. `__all__` declares the public API: these three classes are what users should `import` from the package. Other names in the modules (helpers, private classes) remain accessible via `data_pipeline.ingestion.helper_function` but are not in the wildcard import or the documented API.


Using absolute imports (`from data_pipeline.ingestion import Ingester`) rather than relative (`from .ingestion import Ingester`) is a style choice; both work. The absolute form is slightly more robust to file moves and reads more clearly to a new reader.


**AI sub-question.** *"Modify the **init**.py of a Python package to re-export three classes (Ingester, Transformer, OutputWriter) from internal modules (ingestion, transform, output). Define **all** to declare the public API. Include a brief docstring at the top of the file."* Verify: (1) absolute imports or consistent relative imports (not mixed); (2) `__all__` matches the imported names exactly; (3) no `import *` (always named imports for re-exports); (4) the docstring is concise (one line is enough).


**Q2.** A circular import: `parser.py` needs to import `validator.py`'s `Validator` class for runtime use; `validator.py` needs `parser.py`'s `Token` type for type hints only. Resolve the cycle without restructuring.


**Answer:**


```
# parser.py
from dataclasses import dataclass
from validator import Validator

@dataclass
class Token:
    kind: str
    value: str

def parse(text: str) -> list[Token]:
    v = Validator()
    return v.validate_and_parse(text)


# validator.py
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from parser import Token

class Validator:
    def validate_and_parse(self, text: str) -> list["Token"]:
        # ... parse text and produce a list of Token objects
        return []
```


The `if TYPE_CHECKING:` block is only evaluated when running a type checker (pyright, mypy). At runtime, `TYPE_CHECKING` is `False`, so the import does not execute, and no circular import happens.


The type annotation `"Token"` is a *string* (a forward reference). At runtime, Python does not resolve it; it is just a string attribute. When pyright analyzes the code, it sees the TYPE_CHECKING block and resolves the import for type-checking purposes. Both runtime correctness and type-checker correctness are achieved.


For Python 3.11+, you can use `from __future__ import annotations` at the top of the file to defer all annotations to strings automatically, avoiding the need to quote individual type names. This is increasingly common in modern Python.


**AI sub-question.** *"Resolve a circular import where parser.py imports Validator from validator.py at runtime, and validator.py needs Token from parser.py only for type hints. Use TYPE_CHECKING. Use forward references for the type hints. Show both files."* Verify: (1) `from typing import TYPE_CHECKING` at the top of validator.py; (2) the cycle-breaking import is inside `if TYPE_CHECKING:`; (3) the type hint uses a forward-reference string `"Token"` or relies on `from __future__ import annotations`; (4) the runtime import (parser -> validator) is unchanged.


**Q3.** Write the section of a `pyproject.toml` that declares a package `clinical-pipeline` (PyPI name) which lives in `src/clinical_pipeline/` (Python module name), depends on `pydantic>=2.5,&#x3C;3` and `httpx>=0.27`, has a console script `clinical-pipeline` that runs `clinical_pipeline.main:main`, and includes `data/*.json` files in the wheel.


**Answer:**


```
[project]
name = "clinical-pipeline"
version = "0.1.0"
description = "Clinical data pipeline for ingesting and transforming records."
requires-python = ">=3.11"
dependencies = [
    "pydantic >= 2.5, &#x3C; 3",
    "httpx >= 0.27",
]

[project.scripts]
clinical-pipeline = "clinical_pipeline.main:main"

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[tool.hatch.build.targets.wheel]
packages = ["src/clinical_pipeline"]
include = ["src/clinical_pipeline/data/*.json"]
```


Notes:


- `name` is the PyPI distribution name (with dashes by convention); `clinical_pipeline` is the Python module name (with underscores).
- `dependencies` lists runtime dependencies with version constraints.
- `[project.scripts]` declares a console script: `clinical-pipeline` (the command) maps to `clinical_pipeline.main:main` (the function to call).
- `[build-system]` declares the build backend; here we use Hatchling.
- The `[tool.hatch.build.targets.wheel]` section tells Hatchling where to find the package and what extra files to include.


Different build backends (setuptools, hatchling, flit, poetry) have different sections for the data-file inclusion; the pattern is the same conceptually.


**AI sub-question.** *"Write the pyproject.toml for a package clinical-pipeline. Module name clinical_pipeline (with underscore). Python 3.11+. Depends on pydantic>=2.5,&#x3C;3 and httpx>=0.27. Console script 'clinical-pipeline' calling clinical_pipeline.main:main. Includes data/*.json in the wheel. Use hatchling as the build backend."* Verify: (1) `name = "clinical-pipeline"` (dashes); (2) module path `clinical_pipeline` (underscores); (3) `requires-python = ">=3.11"`; (4) version constraint syntax is correct (`>= 2.5, &#x3C; 3`, not `>=2.5,&#x3C;3` with no spaces required but commonly used); (5) `[project.scripts]` not `[project.entry-points]`; (6) the build-backend section is consistent (hatchling, not poetry).


**Q4.** A teammate uses `pkg_resources` to load a packaged JSON schema:


```
import pkg_resources
schema_text = pkg_resources.resource_string("my_project", "data/schema.json")
schema = json.loads(schema_text.decode("utf-8"))
```


Convert this to use the modern `importlib.resources` API. Why is the conversion worth doing?


**Answer:**


```
import json
from importlib.resources import files

schema_text = files("my_project.data").joinpath("schema.json").read_text(encoding="utf-8")
schema = json.loads(schema_text)
```


Or, if you have the schema as a bytes blob:


```
schema_bytes = files("my_project.data").joinpath("schema.json").read_bytes()
schema = json.loads(schema_bytes)
```


Why convert:


1. **`pkg_resources` is deprecated.** It is part of the older `setuptools` runtime, and importing it is increasingly discouraged. The modern stdlib API `importlib.resources` is intended as its replacement.
2. **Performance.** `pkg_resources` import is slow; it walks every installed package's metadata at startup. `importlib.resources` is in the standard library and has no equivalent overhead.
3. **No setuptools dependency at runtime.** Code that uses `pkg_resources` requires `setuptools` to be installed at runtime. Code that uses `importlib.resources` only depends on Python's standard library, which is one less third-party requirement.
4. **Type hints and IDE support.** `importlib.resources` returns `Traversable` objects with a documented protocol; `pkg_resources` returns various string-or-bytes-shaped objects depending on which method you call, with less consistency.


For a new project in 2026, use `importlib.resources`. For legacy projects, the migration is worthwhile but rarely urgent; do it when you are already touching the affected code.


**AI sub-question.** *"Convert this pkg_resources-based resource-loading code to use importlib.resources. The original loads my_project/data/schema.json as bytes. The modern API should load it as text. Use the encoding parameter explicitly."* Verify: (1) `from importlib.resources import files` (not the old `read_text` function form); (2) `files("my_project.data").joinpath("schema.json").read_text(encoding="utf-8")`; (3) the new code doesn't import `pkg_resources` at all; (4) the new code handles a path with subdirectories correctly.


### Think Deeper


**Q1.** The src/ layout is increasingly the recommended pattern in 2026, but many legacy Python projects use the flat layout (package at project root). Argue (a) that migrating to src/ is worth the effort and (b) that the flat layout is fine and the migration is bikeshedding. State your own view.


**Answer:**


**(a) Worth it.** The src/ layout prevents a real class of bug: code that works in development because the current directory is on sys.path, and breaks for users because the installed version exposes things differently. Catching the discrepancy in development (when you can fix it) rather than at install time (when users complain) is genuinely valuable. The src/ layout also makes the package's *boundary* obvious: everything inside `src/my_package/` is the package; everything outside is build configuration, tests, or documentation. For larger projects with multiple contributors, the discipline of "the package is what is installed; nothing else" is clarifying.


**(b) Bikeshedding.** The flat layout has worked for decades. Most popular packages (numpy, pandas, requests for much of its history) shipped flat-layout. The bugs that src/ catches are rare and usually shallow: a test imports a name that doesn't exist post-install, the test fails, you fix it before merging. The "discipline" argument is real but the discipline can be maintained in flat-layout if the team is careful. Migration costs are nontrivial: every import path may need adjustment, every CI config that walks the project structure may break, every developer's editor configuration needs updating. For a stable project with no current pain, the migration is pure overhead.


**(c) Own view.** For new projects, src/ is the right default; the cost of starting there is zero and the benefits accrue over time. For mature projects in flat-layout that are stable and well-tested, migration is *not* urgent; do it when you have a reason (a build-system change, a new contributor who is confused by the layout, a class of bugs that src/ would have caught). The Python community's slow migration to src/ is healthy: new projects adopt it by default, old projects migrate when they have reason. The debate "should every project migrate now?" is bikeshedding; the question "should new projects default to src/?" has a clear yes.


**Q2.** Python's import system has been called both "elegant" and "byzantine." Both are partly right. Identify two design choices that are elegant and two that are byzantine, and argue whether the language could have done better.


**Answer:**


**Elegant.**


1. *Module-as-object.* Modules are first-class objects with attributes accessible via the dot syntax. This means `os.path.join` is just attribute access; `from os.path import join` is just one more attribute lookup. The data model is consistent: modules, packages, classes, instances all behave like objects with attributes. Other languages have separate machinery for modules; Python's choice of "everything is an object" simplifies the import system enormously.


2. *Caching in sys.modules.* The single global cache of all imported modules means `import os` is essentially free after the first call. Module-level state (singletons, lazy initialization, expensive setup) is shared automatically across importers. The cache is invalidatable (for reloading) but rarely needed; the default behavior matches what programmers expect.


**Byzantine.**


1. *The `__name__ == "__main__":` idiom.* The fact that a Python file can be either a *script* (with `__name__ == "__main__"`) or a *module* (with `__name__` set to its dotted path) creates a subtle asymmetry. Code that works as a script may not work as a module (because `from script import x` triggers a separate import, with a fresh module namespace), and the failure modes are confusing (the script's circular imports look different from a module's circular imports). The idiom itself is a workaround for this asymmetry. A cleaner design would have separate syntax for "this file is a script" and "this file is a library," but Python has both behaviors in one file, with the idiom as the discriminator.


2. *Implicit relative imports (now removed) and the path-vs-package confusion.* For years, Python 2 supported implicit relative imports: `import sibling` inside a package would find `sibling.py` in the same directory. Python 3 removed this, requiring explicit relative imports (`from . import sibling`). The transition was painful and confusing; the rules around `__package__`, `__name__`, and `__path__` are subtle. The fact that running a file directly (`python script.py`) has different package context than importing it (`from pkg import script`) is one of the most confusing things about the system.


**Could it have been better?** Probably yes. A design that separated scripts from modules, that had explicit "this is a package's main entry" vs "this is a library" syntax, that handled relative imports more uniformly, could have been simpler. But the language exists in compatibility constraints with thirty years of code; major changes are very costly. The current system is the negotiated outcome of many incremental improvements, each of which moved the language in the right direction without breaking the prior generation's code. Worse than a fresh design might have been; better than the alternative of breaking everything for a cleaner abstraction.


The lesson, again, is *practicality beats purity*. Python's import system is byzantine in places because it has to be backward-compatible. The elegance peeks through in the places where the design started clean (modules as objects, sys.modules as a cache). The byzantine parts are the joints where backward compatibility met forward thinking.


**Q3.** Imagine a hypothetical Python 4 that redesigns the import system. What three changes would you make, and what would you keep? Be specific about what gets broken.


**Answer:**


**Changes:**


1. **Separate scripts from modules syntactically.** A file would be either a *script* (top of file: `#!/usr/bin/env python`) or a *module* (no shebang). Scripts could not be imported; modules could not be run directly. The `if __name__ == "__main__":` idiom would be unnecessary. A package's entry point would be declared explicitly in `pyproject.toml`, not inferred from `__main__.py` or `__name__`.


2. **Unify the relative/absolute import rules.** All imports would be absolute by default. Relative imports would still be allowed within a package, but the dot-prefix syntax (`from . import sibling`) would be replaced with a clearer syntax like `from this_package import sibling`. The `__package__` and `__name__` magic would be simplified.


3. **First-class lazy imports.** A keyword `lazy import x` would defer the import until `x` is first accessed. This would replace the manual `if TYPE_CHECKING:` trick for type-only imports and the inside-function imports for circular-breaking. Type checkers would understand `lazy` natively.


**Keep:**


- Modules as first-class objects with attribute access.
- sys.modules caching.
- The relative `from package import name` syntax for accessing names within a package.
- The packaging conventions (`pyproject.toml`, src/ layout, console-script entry points).
- The `importlib.resources` and `importlib.metadata` APIs.


**Breaks:**


- Every script with `if __name__ == "__main__":` would need to be either converted to a real script (shebang) or to a console-script entry point.
- Every relative import would need to be updated to the new syntax.
- Every TYPE_CHECKING trick and inside-function lazy import would be replaced (cleanly) by `lazy import`.
- Tools that introspect `__name__` and `__package__` would need to adapt to a simpler model.


**Why not actually do this?** The migration cost is enormous. Python has decades of code. The bugs the redesign would prevent are real but not crippling. The current system, while byzantine, works. Python 4 (if it ever happens) is more likely to be incremental than revolutionary. The community has learned, painfully from the 2-to-3 transition, that big breakages are expensive.


The exercise of imagining Python 4 is useful for understanding what the current system is *doing* and *why*. The system makes more sense once you see it as a compromise rather than a clean design. Python's elegance is in the parts it got right; its byzantine corners are in the parts where backward compatibility kept it from getting better. Both are real.


**Q4.** *Case study.* A fintech startup deployed a new release Friday afternoon. The CI tests passed; staging worked. In production, the `payment-service` failed to start with `ImportError: cannot import name 'PaymentProcessor' from partially initialized module 'payments.core' (most likely due to a circular import)`. The team spent four hours rolling back, then four more hours diagnosing why dev/staging hadn't caught it. The eventual root cause was a circular import that only manifested under a specific production-only condition. Hypothesize three production-only conditions that could turn a latent circular import into a startup failure that dev/staging don't catch. For each, state the chapter's recommended structural fix.


**Answer (model exemplar):**


Three plausible production-only triggers:


1. **Import order changes because gunicorn pre-forks differently than the dev `python -m` runner.** In dev, the team ran `python -m payments.api`, which loaded modules in the order the imports were declared. In production with gunicorn's `--preload` flag, the worker manager imports `payments.core` first, then forks. If the cycle was previously broken by *which* module loaded first, the prod load order can expose it. Fix: restructure to remove the cycle (Chapter §8.6 option 1), don't rely on accidental load order.


2. **A monkey-patch in `conftest.py` accidentally fixed the cycle in tests.** A pytest conftest imported a stub of `PaymentProcessor` early, populating `sys.modules` before the real module was loaded. The stub broke the cycle by being the partial-module that the cycle's second arm read. Tests passed; prod failed because no conftest was present. Fix: use `TYPE_CHECKING` for type-only cycle-breakers (option 3) so the runtime behavior is independent of test fixtures.


3. **A lazy-import decorator that only fires on the first request.** The codebase used `@lazy_import("payments.core.PaymentProcessor")` to defer the import. In dev, the team always exercised at least one request before noticing breakage; in prod, the health-check endpoint didn't touch the lazy path, so the broken import didn't surface until the *first real payment* arrived (4 hours after deploy, when traffic ramped up). Fix: import-at-call-site (option 2) is fine for breaking cycles, but the eager structural fix (option 1) catches cycles at startup, where they're cheap to diagnose.


**The general lesson:** every "fix" that defers the import (TYPE_CHECKING, inside-function, lazy_import) trades a startup-time failure for a runtime-time failure. Production failures are expensive; startup failures are cheap. The discipline is: use option 1 (restructure) as the default; reach for the deferred fixes only when restructuring is genuinely impossible (legacy third-party constraints). In code review, every circular-import workaround should carry a comment naming why option 1 wasn't chosen.


---


## Chapter Summary


Imports are not magic. The system finds a file, executes it, caches the resulting module object, and binds names. The cache means second imports are free. The execution is top-to-bottom, which is why circular imports can be subtle.


Modern Python projects use the src/ layout: package source under `src/&#x3C;package>/`, with `pyproject.toml` at the root declaring dependencies, console scripts, and metadata. `__init__.py` makes a directory a package; it can be empty or it can re-export names. Absolute imports are the modern default; relative imports are fine within a sub-package.


Circular imports are a structural smell. Fixes, in order of preference: restructure to eliminate the cycle; use TYPE_CHECKING for type-only imports; import inside functions; import the module rather than the names.


The `if __name__ == "__main__":` idiom lets a file double as a script and a library. For packages, console scripts in `pyproject.toml` are the cleaner alternative.


The modern resource and metadata APIs (`importlib.resources`, `importlib.metadata`) replaced the older `pkg_resources` patterns. They are faster, dependency-free at runtime, and aware of zip-installed packages.


We saw the morning checklist for AI-generated imports: verify the paths exist, check version consistency, prefer absolute imports, flag unused imports, group in PEP 8 order. Ruff can enforce most of these automatically.


Chapter 9 turns to iterators and generators: the lazy-first mindset that makes Python comfortable with streams of unbounded size, and the patterns that turn loops into expressions of intent.

© Socratopia — socratopia.app← PreviousData + Behavior — Dataclasses, Pydantic v2, and ProtocolsNext →Iterators, Generators, and the Lazy-First Mindset•*AI tools love to import paths that moved or never existed — want to copy the morning-checklist into your review flow before we move on?

Download FreeSocratopia · No reading required · No language barrier