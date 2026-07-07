# Chapter 1: Functions, Graphs, and the Language of Mathematics


Imagine you fire a cannonball into the air. The cannonball rises, arcs gracefully overhead, and crashes back to earth. At any given moment — say, exactly one second after launch — the ball is at a specific height. Two seconds after launch, it's at a different height. Three seconds in, a different height still.


There is a rule at work here: give me a time, and I'll tell you the height. This idea of a rule that turns one number into another is the most important idea in all of mathematics. We call it a **function**, and calculus is the art of understanding how functions change.


Before we can talk about how things change, we need to understand what they are. This chapter is about the language — functions, graphs, transformations, compositions — that we will use in every single chapter that follows.


## 1.1 What Is a Function?


Think about a vending machine. You press button B3, and out comes a bag of chips. Press B7, and out comes a granola bar. The machine has a rule: each input code produces exactly one output item. That's a function.


More precisely: a **function** is a rule that assigns to each input exactly one output. The set of valid inputs is called the **domain**, and the set of all possible outputs is called the **range**.


Notice the word "exactly." If you press B3 and sometimes get chips and sometimes get a candy bar, that's not a function — it's a broken machine. A function must be consistent: the same input always produces the same output.


### Definition: Function


A **function** $f$


In plain language: the domain is the set of inputs the function is allowed to accept, and the range is the set of outputs it can produce.


The notation $f(x)$
**Example.** Let $f(x) = x^2$


Notice that two different inputs ($3$
**The natural domain.** When we write a formula like $f(x) = x^2$
But consider $g(x) = \sqrt{x}$. You cannot take the square root of a negative number (and stay in the real numbers), so the natural domain is $x \geq 0$

---

# Chapter 2: Trigonometry, Exponentials, and Logarithms


In Chapter 1, we met functions and learned to read, transform, and compose them. Most of the examples involved polynomials — $x^2$
Consider: how does the height of a point on a rotating wheel change over time? How does a population grow when each individual reproduces at a constant rate? How does a radioactive substance decay? How does an earthquake's intensity compare to another that registers one unit higher on the Richter scale?


None of these can be described by polynomials. They require three new function families that are, in a sense, the "exotic species" of the mathematical world: **trigonometric functions** (for oscillation and rotation), **exponential functions** (for growth and decay), and **logarithms** (for reversing exponential processes and compressing huge ranges).


These three families are the vocabulary of the physical world. Master them here, and you'll recognize them everywhere in the chapters to come.


## 2.1 Angles and the Unit Circle


### Radian Measure


Most people meet angles in degrees — a full turn is 360°, a right angle is 90°, and so on. Degrees are a historical convention (probably from ancient Babylonian astronomy), but they are awkward for calculus. We need a measurement system where the angle itself is a pure number, naturally connected to arc length.


Enter **radian measure**. Wrap a string along the circumference of a circle of radius 1 (the **unit circle**). The angle subtended at the center equals the length of the arc. Since the full circumference of a unit circle is $2\pi$
### Definition: Radian


One **radian** is the angle subtended at the center of a unit circle by an arc of length 1.


A full rotation = $2\pi$
Therefore: $1\text{ radian} = \frac{360°}{2\pi} \approx 57.3°$
**Conversion formulas:**


$\text{radians} = \text{degrees} \times \frac{\pi}{180°}, \qquad \text{degrees} = \text{radians} \times \frac{180°}{\pi}$
$\sqrt{2}/2$

---

# Chapter 3: The Limit — Getting Close Without Arriving


We know how to evaluate a function at a point. Give me $f(x) = x^2 + 1$
But here's a question that changes everything: what if we can't plug in?


Consider $f(x) = \dfrac{x^2 - 1}{x - 1}$
And yet, something interesting happens near $x = 1$
||
|---|
| 0.9 | 1.9 |
| 0.99 | 1.99 |
| 0.999 | 1.999 |
| 1.001 | 2.001 |
| 1.01 | 2.01 |
| 1.1 | 2.1 |


The values approach $2$
This idea — approaching without arriving — is the foundation of calculus. Every definition that follows (derivative, integral, series) is secretly a limit in disguise.


## 3.1 The Intuitive Idea of a Limit


Let's make the intuition precise before we formalize it.


We say "the limit of $f(x)$
$\lim_{x \to a} f(x) = L$.

---

# Chapter 4: Continuity, Limits at Infinity, and Asymptotes


In Chapter 3, we established that limits are the language of "approaching." But most of the time, when you plug $x = a$
There's a name for the property that makes direct substitution valid: **continuity**. Informally, a function is continuous if you can draw its graph without lifting your pencil. Precisely, it means the limit equals the function value.


This chapter does two things. First, it gives continuity its formal definition and examines where and why it fails. Second, it looks outward — to the ends of the number line, where $x \to \pm\infty$
## 4.1 Continuity


### The Three-Part Definition


In Chapter 3, we saw that a limit and a function value can be independent: a limit can exist at $x = a$
### Definition: Continuity at a Point


A function $f$


In plain language: the function exists at $a$
A function is **continuous on an interval** if it is continuous at every point in that interval.


### Types of Discontinuity


When continuity fails, it fails in one of three ways:


**Removable discontinuity.** The limit exists, but either $f(a)$
*Example:* $f(x) = \dfrac{x^2-1}{x-1}$
**Jump discontinuity.** The one-sided limits both exist but differ: $\lim_{x\to a^-}f(x) \neq \lim_{x\to a^+}f(x)$
*Example:* The floor function $\lfloor x \rfloor$
**Infinite discontinuity (essential discontinuity).** At least one one-sided limit is $\pm\infty$
*Example:* $f(x) = 1/x$
### Which Functions Are Continuous?


The following classes of functions are continuous on their natural domains:


- Polynomials: continuous everywhere.
- Rational functions: continuous except where the denominator is $0$
Root functions $\sqrt[n]{x}$: continuous on their domain.

---

# Chapter 5: The Derivative — Instantaneous Change


A car is moving down a highway. After two hours, you read the odometer: you've traveled 150 miles. Your average speed was 75 miles per hour. But at this very instant — right now — are you going exactly 75 mph? Almost certainly not. You may have slowed to 60 in a construction zone, sped to 80 on an open stretch, or been stopped at a red light at some point.


The odometer tells you *total distance*. The speedometer tells you something fundamentally different: your speed *right now*, at this instant. Not over an hour. Not over a minute. At this precise moment.


The mathematical concept that captures "right now" is the **derivative**. It is the single most important idea in all of calculus, and every concept in the rest of this book — optimization, curve sketching, integration, differential equations, multivariable calculus, gradient descent — is built on top of it.


## 5.1 The Slope Problem and the Tangent Line


In Chapter 1, we learned that the slope of a line through two points $(x_1, y_1)$
$m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\Delta y}{\Delta x}$. Compute $f'(x)$

---

# Chapter 6: Differentiation Rules — Power, Product, and Quotient


In Chapter 5, we computed every derivative by going back to the definition — forming the difference quotient and taking the limit. For $f(x) = x^2$
There has to be a better way. And there is: a small collection of rules — the **power rule**, **product rule**, and **quotient rule** — that let us differentiate any combination of polynomials and rational functions in seconds, without ever going back to the definition.


These rules are not magic. Each one can be derived from the definition (we'll sketch the proofs), but once established, they become a toolkit you use automatically. The goal of this chapter is to make differentiation feel fluent and natural.


## 6.1 Basic Rules


### The Constant Rule


The simplest function: $f(x) = c$
$\frac{d}{dx}[c] = 0$

---

# Chapter 7: The Chain Rule and Implicit Differentiation


So far, our differentiation rules handle sums, products, and quotients. But there is one operation we haven't covered: **composition**. In Chapter 1, we learned that $\sin(x^2)$ are all compositions — functions built by feeding one function's output into another.

---

# Chapter 8: Transcendental Functions and Their Derivatives


With the chain rule in hand, we can now tackle the functions that actually govern the physical world. Polynomials are useful, but they don't oscillate, grow exponentially, or compress ranges logarithmically. For those behaviors, we need the transcendental functions: $\sin x$
This chapter derives the derivatives of all these functions. Each derivation is worth understanding — not just memorizing the result — because the methods reveal deep connections between these functions. The central revelation: $e^x$
## 8.1 Derivatives of Sine and Cosine


In Chapter 3, we proved two key limits (with $\theta$
$\lim_{\theta\to 0}\frac{\sin\theta}{\theta} = 1 \qquad \text{and} \qquad \lim_{\theta\to 0}\frac{1-\cos\theta}{\theta} = 0$−sinxd/dx

---

# Chapter 9: Optimization — Finding the Best


Nature optimizes. Light travels the path that minimizes time. Soap bubbles form the shape that minimizes surface area for a given volume. Evolution drives organisms toward efficiency. And in human affairs, we optimize constantly: engineers maximize structural strength, doctors minimize side effects, machine learning algorithms minimize prediction error.


In each case, the mathematical question is the same: among all possible values of a quantity, which one is largest or smallest? This is optimization, and the derivative is the key.


The reason is simple. At a maximum or minimum of a smooth function, the tangent line is horizontal — the function has momentarily stopped changing. In mathematical terms: the derivative is zero. Optimization reduces to finding where $f' = 0$
But there are subtleties. Not every point where $f' = 0$
## 9.1 Absolute and Local Extrema


### Definitions


A function $f$
A function $f$
**Analogy:** on a mountain range, the absolute maximum is the highest peak. A local maximum is any peak that is higher than its immediate surroundings — but might be shorter than another peak elsewhere.


### The Extreme Value Theorem (EVT)


We stated this in Chapter 4, now we use it:


**EVT:** If $f$
The hypotheses matter: if the interval is open (e.g., $(0,1)$
**Example.** $f(x) = x$
## 9.2 Critical Points and Fermat's Theorem


### Fermat's Theorem


**Theorem.** If $f$
**Proof.** Suppose $f$
$f(c+h) \leq f(c) \implies f(c+h) - f(c) \leq 0$

---

# Chapter 10: Related Rates and Linear Approximation


In Chapter 9, we optimized functions at a single frozen moment. Now we consider functions that are always changing — quantities linked by a geometric or physical relationship, all varying simultaneously with time.


Think of a ladder sliding down a wall. As the base slides outward, the top slides downward. The horizontal and vertical positions are both changing, and they're linked by the Pythagorean theorem. If you know how fast the base is sliding, how fast is the top dropping?


This is a **related rates** problem. The key insight: differentiate the geometric constraint with respect to time, using implicit differentiation. The result is a relationship between the rates of change — which is what we want.


## 10.1 Related Rates


### The Method


Suppose quantities $x$
**Step-by-step procedure:**


1. Draw a picture and label relevant quantities with variables.
2. Identify the constraint (a geometric/physical law relating the variables).
3. Identify what is given and what is asked ($\frac{dx}{dt}$
Differentiate the constraint with respect to $t$
Substitute the given values and solve for the unknown rate.


### Classic Example: The Sliding Ladder


A 10-meter ladder leans against a wall. The base slides away from the wall at 2 m/s. How fast is the top sliding down when the base is 6 m from the wall?


Step 1: Let $x$
Step 2: Constraint: $x^2 + y^2 = 100$
Step 3: Given: $dx/dt = 2$
Step 4: Differentiate with respect to $t$
$2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0 \implies \frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}$8

---

# Chapter 11: The Shape of a Curve — Concavity and Curve Sketching


You now have powerful tools: the derivative $f'$
This chapter also contains one of calculus's most important theorems — the **Mean Value Theorem** — which connects the average behavior of a function over an interval to its instantaneous behavior at some interior point. The MVT is the workhorse behind many of calculus's deeper results, including the relationship between derivatives and monotonicity that we've been using informally.


## 11.1 Concavity


### Definition: Concavity


$f$
$f$
**Geometric interpretation:**


**Intuitive imagery:** For concave up, imagine driving along a road and turning left — the road curves toward you. For concave down, the road curves away. Alternatively: concave up means you could hold water in the curve (it's a bowl); concave down means water would run off (it's a hill).


### Definition: Inflection Point


An **inflection point** is a point where the concavity changes — from concave up to concave down, or vice versa.


**Necessary condition:** At an inflection point $c$
**Warning:** $f''(c) = 0$
**Example.** $f(x) = x^4$
**Contrast:** $f(x) = x^3$
## 11.2 Curve Sketching


With $f$
**Curve sketching procedure:**


1. **Domain:** Find the natural domain.
2. **Intercepts:** Find $f(0)$
**Symmetry:** Is $f$
**Asymptotes:** Vertical asymptotes (from Chapter 4); horizontal asymptotes (behavior as $x\to\pm\infty$
**Increasing/decreasing:** Find and analyze the sign of $f'(x)$
**Local extrema:** Apply first or second derivative test.
3. **Concavity and inflection points:** Find and analyze the sign of $f''(x)$
**Sketch:** Plot key points and draw a smooth curve consistent with all information.


**Example.** Sketch $f(x) = \dfrac{x^2}{x^2-1}$
1. **Domain:** $x \neq \pm 1$
2. **Intercepts:** $f(0) = 0$
3. **Symmetry:** $f(-x) = \frac{x^2}{x^2-1} = f(x)$
4. **Asymptotes:**


5. **Increasing/decreasing:**


$f'(x) = \frac{2x(x^2-1) - x^2\cdot 2x}{(x^2-1)^2} = \frac{-2x}{(x^2-1)^2}$.

---

# Chapter 12: L'Hôpital's Rule and Indeterminate Forms


In Chapter 3, we evaluated limits like $\lim_{x\to 1}\frac{x^2-1}{x-1}$
And what about $\lim_{x\to\infty}xe^{-x}$
These all involve expressions that take on "indeterminate" forms like $0/0$
## 12.1 Indeterminate Forms


Before L'Hôpital, a taxonomy. An **indeterminate form** is a limit whose value cannot be determined solely from the form of the expression.


| Form | Example |
|---|---|
||
||
||
| $\infty - \infty$
$\lim_{x\to\infty}(\sqrt{x^2+x}-x)$ |
||
||
||

---

# Chapter 13: Taylor Polynomials — Approximating with Polynomials


In Chapter 10, we found that near any point $a$
The brilliant insight of Brook Taylor (1715) is this: for a function $f$
This connects everything: the polynomials you've known since algebra, the derivatives you just mastered, and (looking ahead to Part IV) infinite series that converge to functions exactly.


## 13.1 The Taylor Polynomial


### Building the Approximation


The linear approximation at $a$
$P_1(x) = f(a) + f'(a)(x-a)$. The apex is at $t^* = 2\sqrt{2}$

---

# Chapter 14: The Definite Integral — Accumulated Change


For nine chapters, we've been asking: how fast is this function changing? Now we ask the opposite: given the rate of change, how much has accumulated?


Suppose you know your car's velocity at every instant — a function $v(t)$
This "summing infinitely many infinitely small pieces" is exactly the **definite integral**. The integral turns a continuous rate of change into an accumulated total. And as we'll discover in Chapter 15, it's the inverse operation of differentiation — a connection so deep and surprising that it earned its discoverers (Newton and Leibniz) immortality.


## 14.1 The Problem of Area


### A Motivating Geometry Problem


Calculus wasn't invented for physics alone — one of its original motivations was the age-old geometric problem: find the area of a region bounded by a curve.


The area of a rectangle is easy. But what is the area under the curve $y = x^2$
The region has a curved top. No simple formula applies. But we can *approximate* it with rectangles.


Divide $[0,1]$
Sum all rectangles:


$A_n = \sum_{i=1}^{n}f(x_i)\Delta x = \sum_{i=1}^{n}\left(\frac{i}{n}\right)^2\cdot\frac{1}{n} = \frac{1}{n^3}\sum_{i=1}^{n}i^2$.

---

# Chapter 15: The Fundamental Theorem of Calculus


We have two great concepts: the derivative (how fast a function changes) and the integral (how much a function accumulates). These ideas seem completely different. The derivative came from slopes of tangent lines. The integral came from areas of curved regions. One is a local concept (what's happening right now), the other is global (the total over an interval).


And yet, as Isaac Newton and Gottfried Leibniz discovered independently in the 1660s–1680s, these two concepts are the **inverse** of each other. Differentiation and integration undo each other — as perfectly as addition undoes subtraction. This discovery, the **Fundamental Theorem of Calculus**, transformed mathematics and science. It turned the laborious computation of areas into a mechanical process. It gave physicists the tools to derive Kepler's laws from Newton's gravity, compute planetary orbits, and describe electricity and magnetism.


The FTC has two parts. Both are important. Together, they are the most important theorem in calculus.


## 15.1 FTC Part 1: Derivative of an Integral


### The Setup


Define a new function $F(x)$
$F(x) = \int_a^x f(t)\,dt$

---

# Chapter 16: Substitution and Integration by Parts


The Fundamental Theorem of Calculus turned integration into "find an antiderivative." But our antiderivative table only covers basic forms. What about $\int 2x\cos(x^2)\,dx$
We need integration techniques — systematic methods for transforming difficult integrals into ones we can evaluate. This chapter covers the two most important: **$u$ (the chain rule for integration) and **integration by parts** (the product rule for integration).


## 16.1 $u$
### The Idea


The chain rule for derivatives says $(f(g(x)))' = f'(g(x))\cdot g'(x)$
$\frac{d}{dx}[f(g(x))] = \frac{df}{dg}\cdot\frac{dg}{dx}$.

---

# Chapter 17: Advanced Integration Techniques


Three situations arise frequently that require specialized integration strategies beyond substitution and parts: rational functions, trigonometric powers, and expressions under square roots. This chapter provides systematic approaches for each, with particular emphasis on recognizing "which technique applies when" — pattern recognition is the key skill.


## 17.1 Partial Fractions


### The Idea


We know $\frac{1}{x-1} + \frac{1}{x+1} = \frac{2x}{x^2-1}$
### Setup: Proper vs. Improper Fractions


**Proper:** degree of numerator $&#x3C;$
**Improper:** degree of numerator $\geq$
### The Cases


**Case 1: Distinct linear factors.** If the denominator factors as $(x-r_1)(x-r_2)\cdots(x-r_n)$
$\frac{p(x)}{(x-r_1)(x-r_2)\cdots(x-r_n)} = \frac{A_1}{x-r_1} + \frac{A_2}{x-r_2} + \cdots + \frac{A_n}{x-r_n}$, $\sqrt{a^2+x^2}$

---

# Chapter 18: Improper Integrals


The definite integral $\int_a^b f(x)\,dx$
These are **improper integrals**, and they appear constantly in applications: the total probability under a normal curve (infinity to infinity), the energy needed to escape Earth's gravity (zero to infinity), the work done against an inverse-square force.


The key idea: extend the FTC by taking a limit. An improper integral converges if this limit exists and is finite; otherwise it diverges.


## 18.1 Type 1: Infinite Limits


### Definition


$\int_a^{\infty}f(x)\,dx = \lim_{t\to\infty}\int_a^t f(x)\,dx$.

---

# Chapter 19: Applications of Integration


The Fundamental Theorem taught us *how* to evaluate definite integrals. Now we ask *what* they measure. The surprising answer: nearly everything.


Integration is the mathematical language of accumulation — of area swept out, volume traced through, distance traveled along a curve, work performed against resistance, and probability distributed across possibilities. Each application follows the same logic: slice the quantity into thin pieces, approximate each piece, sum them all, take the limit. You already know this logic. This chapter is about recognizing it in new disguises.


We'll revisit our cannonball one more time — computing the actual length of its arc through the air — and see how the Gaussian integral from Chapter 18 unlocks the entire theory of probability distributions.


## 19.1 Area Between Curves


### The Setup


In Chapter 14 we computed $\int_a^b f(x)\,dx$
If $f(x) \geq g(x)$
$A = \int_a^b [f(x) - g(x)]\,dx$ around the $x$

---

# Chapter 20: Sequences and Series


We've been computing finite sums throughout this book: Riemann sums with $n$
The answer leads to one of calculus's most beautiful territories: infinite series, where $1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \cdots = 2$
## 20.1 Sequences


### What Is a Sequence?


A **sequence** is an ordered list of numbers: $a_1, a_2, a_3, \ldots$
**Examples:**


### Convergence of Sequences


**Definition.** A sequence $\{a_n\}$
If no such $L$
This is the Chapter 3 limit definition, adapted from continuous to discrete. All the algebraic limit laws carry over: if $\lim a_n = L$
**Useful tool:** If $f$
**Example.** $\lim_{n\to\infty}\frac{3n^2+5}{2n^2-1}$
Divide numerator and denominator by $n^2$
**Example.** $\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n = e$
This is the definition of $e$
### The Squeeze Theorem for Sequences


If $a_n \leq b_n \leq c_n$
**Example.** $\lim_{n\to\infty}\frac{\sin n}{n} = 0$
### Monotone Sequences and the Completeness Axiom


A sequence is **monotone increasing** if $a_{n+1} \geq a_n$
**Monotone Convergence Theorem.** A sequence that is monotone and bounded must converge.


This theorem, whose proof rests on the completeness of $\mathbb{R}$
**Example.** Define $a_1 = 1$).

---

# Chapter 21: Convergence Tests and Power Series


Chapter 20 gave us a toolkit for determining whether series converge. But the real prize wasn't the toolkit itself — it was unlocking the question we've been building toward since Chapter 13: when can a function be represented as an infinite polynomial, and on what domain is that representation valid?


This chapter completes the convergence toolkit and introduces **power series** — infinite polynomials in $(x - a)$
## 21.1 The Integral Test and Estimating Sums


### Proof of the Integral Test


Suppose $f$
Because $f$
Integrating: $a_{n+1} = f(n+1) \leq \int_n^{n+1} f(x)\,dx \leq f(n) = a_n$
Sum from $n = 1$
$\sum_{n=2}^{N+1} a_n \leq \int_1^{N+1} f(x)\,dx \leq \sum_{n=1}^N a_n$

---

# Chapter 22: Power Series and Taylor Series


Chapter 13 introduced Taylor polynomials as finite approximations — the parabola that best fits a function near a point. Chapter 21 gave us the machinery to handle infinite series. Now these threads converge: a Taylor *series* is a Taylor polynomial extended to infinity, and the question is whether the infinite series actually equals the original function.


When it does, the function is represented as an infinite polynomial. This is one of the deepest results in calculus: functions as diverse as $e^x$
## 22.1 From Taylor Polynomials to Taylor Series


### Recall: Taylor Polynomials (Chapter 13)


The $n$
$P_n(x) = \sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x-a)^k$.

---

# Chapter 23: Functions of Several Variables


Every calculation so far has involved a single input and a single output: $f(x)$
The good news: most of calculus carries over. The key challenge: when a function has multiple inputs, the notion of "derivative" splits into many partial derivatives — one for each input direction. And the geometry of graphs is now surfaces in three or more dimensions, which requires new vocabulary and new intuition.


## 23.1 Functions of Two Variables


### Definition and Domain


A **function of two variables** assigns to each ordered pair $(x, y)$
**Examples:**

---

# Chapter 24: Partial Derivatives, Gradients, and Optimization


Chapter 23 introduced partial derivatives as slopes in coordinate directions. But what's the slope in an arbitrary direction — say, at 45° to the axes? And how do we find the maximum or minimum of a function of several variables?


The answers center on the **gradient**: a vector that packages all partial derivatives into a single object. The gradient points in the direction of steepest ascent, and its magnitude measures how steeply the surface rises in that direction. For optimization — finding maxima, minima, and saddle points — the gradient is the fundamental tool.


This is also where Thread C reaches its culmination. Gradient descent in machine learning is literally this: compute the gradient of the loss function, step in the opposite direction (steepest descent), repeat. The mathematics of Chapter 24 is the mathematical heart of neural network training.


## 24.1 The Gradient


### Definition


The **gradient** of $f(x,y)$
$\nabla f(a,b) = \left(\frac{\partial f}{\partial x}(a,b),\, \frac{\partial f}{\partial y}(a,b)\right) = f_x(a,b)\,\mathbf{i} + f_y(a,b)\,\mathbf{j}$25

---

# Chapter 25: Double and Triple Integrals


The promise made in Chapter 18 is now due. We computed $\int_{-\infty}^\infty e^{-x^2}\,dx$
The core idea is the same as always: slice, approximate, sum, limit. But now we slice in two (or three) directions, and the Riemann sum becomes a double (or triple) sum.


## 25.1 Double Integrals over Rectangles


### The Idea


For $f(x,y)$
Choose a sample point $(x_{ij}^*, y_{ij}^*)$
$\sum_{i=1}^m\sum_{j=1}^n f(x_{ij}^*, y_{ij}^*)\,\Delta x\,\Delta y$.

---

# Chapter 26: Vector Fields and Line Integrals


Gravity pulls downward everywhere near Earth. Wind moves in patterns across a weather map. Electric field lines radiate outward from a positive charge. These are all **vector fields** — functions that assign a vector (magnitude and direction) to each point in space.


How much work does a force field do when a particle travels along a curved path? How much fluid flows across a surface? These questions require a new kind of integral: the **line integral**, which integrates over a curve rather than an interval. The line integral is the final essential piece before the Grand Unification theorems of Chapter 27.


## 26.1 Vector Fields


### Definition


A **vector field** in $\mathbb{R}^2$
In $\mathbb{R}^3$
**Examples:**


- **Gravitational field:** $\mathbf{F}(\mathbf{r}) = -\frac{GM}{|\mathbf{r}|^2}\hat{\mathbf{r}} = -\frac{GM}{(x^2+y^2+z^2)^{3/2}}(x,y,z)$
- **Electric field of point charge:** Same inverse-square form.


- **Gradient field:** $\mathbf{F} = \nabla f = (f_x, f_y)$
- **Rotation field:** $\mathbf{F}(x,y) = (-y, x)$


### Gradient Fields and Potentials


A vector field $\mathbf{F}$
**Test for conservative fields in 2D:** If $\mathbf{F} = (P, Q)$
**Example.** $\mathbf{F} = (2xy, x^2+e^y)$
**Example.** $\mathbf{F} = (-y, x)$
## 26.2 Line Integrals of Scalar Functions


### Arc-Length Integral


Given a curve $C$
$\int_C f\,ds = \int_a^b f(x(t),y(t))\,|\mathbf{r}'(t)|\,dt$ is the arc-length element.

---

# Chapter 27: Green's, Stokes', and the Divergence Theorem


We have arrived at the summit.


The single-variable Fundamental Theorem of Calculus — $\int_a^b f'(x)\,dx = f(b) - f(a)$
The three theorems of this chapter are higher-dimensional versions of the same idea. Green's Theorem relates a double integral over a region to a line integral around its boundary. Stokes' Theorem relates a surface integral to a line integral around the surface's boundary. The Divergence Theorem relates a triple integral over a solid to a surface integral over its boundary. All three say: *integral of a derivative over a region = integral of the function over the boundary*.


This single unifying principle is the heartbeat of modern mathematics and physics.


## 27.1 Green's Theorem


### Statement


**Green's Theorem.** Let $C$
$\oint_C P\,dx + Q\,dy = \iint_D\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\,dA$, $dS = \sqrt{3}\,dA$

---