# Chapter 1: The Limitations of Riemann Integration


A student finishing a first rigorous course in real analysis has just learned the Riemann integral and has every reason to be satisfied with it. Continuous functions on closed intervals are Riemann integrable. The fundamental theorem of calculus holds. The integral is linear, monotone, and additive across intervals. With a little extra work the class of integrable functions widens to include any bounded function with only countably many discontinuities. What more could one want?


The answer is: convergence. Once analysis starts asking the natural questions about sequences of functions; when does $\int \lim f_n = \lim \int f_n$
This chapter exhibits three concrete failures. They are not pathologies invented to embarrass Riemann; they are precisely the situations that twentieth-century analysis (functional analysis, probability theory, partial differential equations, harmonic analysis) needs to handle routinely. By the end of the chapter the reader should feel the same way Lebesgue did in 1902: the Riemann integral is a working tool with a glass ceiling, and one needs a new construction to break through.


The rest of the book builds that construction. The three failures laid out here are the punch list. Chapters 7 through 9 deliver the answers.


## 1.1 The Riemann Integral and Its Class of Integrable Functions


Before we can sharpen what Riemann does wrong, let us recall what Riemann does right. Fix a closed bounded interval $[a, b]$
$m_i(f) = \inf_{x \in [x_{i-1}, x_i]} f(x), \qquad M_i(f) = \sup_{x \in [x_{i-1}, x_i]} f(x).$