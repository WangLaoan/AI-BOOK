# Chapter 5: Black-Scholes via SDE + Feynman-Kac


The original 1973 derivation of the Black-Scholes formula proceeded via a hedging argument: a portfolio long an option and short a position in the underlying could be made instantaneously risk-free, and by no-arbitrage must therefore earn the risk-free rate. The argument is elegant and economically meaningful, but it leaves a residual technical question. Why does the resulting PDE have a solution that is the discounted expectation of the payoff under the risk-neutral measure? The answer is the Feynman-Kac theorem, a named result that bridges PDE and expectation. This chapter presents the BSM derivation via SDE plus Feynman-Kac, the modern formulation that connects the hedging argument of Chapter 4 to the formula on every derivatives trader's screen.


We will derive the BSM PDE from Itô's lemma plus the risk-neutral martingale property, state Feynman-Kac as the named result that completes the bridge, and derive the closed-form European call formula. We will also discuss the assumptions on which BSM rests, in preparation for the smile-surface, local-vol, and stochastic-vol generalizations of Chapters 6 through 10. The reader who finishes this chapter will understand BSM as a *quoting language* — a one-dimensional summary of option prices, not a forecast of realized vol.


## 5.1 The BSM PDE Derivation


Under the risk-neutral measure $\mathbb{Q}$
$dS_t = (r - q) S_t\, dt + \sigma S_t\, dW^\mathbb{Q}_t,$