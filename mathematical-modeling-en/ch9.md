# Chapter 9: Strategy 5 — Discrete Models and Recursion


The logistic differential equation from Chapter 6 describes population growth as a smooth, continuous flow. But insects in a meadow don't grow continuously — they breed once per year, in spring. A bank account doesn't accrue interest continuously (unless you have a very unusual bank) — it compounds monthly or annually. A computer program doesn't run continuously — it executes one instruction at a time.


Many phenomena are intrinsically discrete: they happen in steps, generations, or transactions. For these, the right modeling tool is a **difference equation** — the discrete-time analog of a differential equation.


And here's the surprise: the discrete version of the logistic model, which looks almost identical to the continuous version, exhibits something that the continuous version never does — **chaos**.


## 9.1 Difference Equations


Instead of $\frac{dN}{dt} = f(N)$
$N_{n+1} = g(N_n)$.