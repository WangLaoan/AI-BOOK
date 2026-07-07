# Chapter 9: Stochastic Volatility: Heston with Heston-Trap and Cos Method


Heston's 1993 paper *A Closed-Form Solution for Options with Stochastic Volatility* introduced what remains, three decades later, the canonical stochastic-volatility model. The Heston model writes the variance as its own SDE, with mean reversion to a long-run level, vol-of-vol, and correlation to the spot. The model's characteristic function admits a closed-form expression via a Riccati ODE, which allows derivative pricing via Fourier inversion. The closed form (more precisely, semi-closed: a one-dimensional Fourier integral) made Heston the first stochastic-vol model that was actually tractable for production.


The naive Heston implementation has two well-known problems. First, the characteristic function as originally stated contains a complex logarithm with branch-cut ambiguity that produces oscillating sign errors for some parameter ranges; this is the "Heston trap." Second, Fourier inversion via standard numerical methods (Lewis fundamental transform, Carr-Madan) is sensitive to the choice of damping parameter and can be slow for short-dated options. Both problems have practitioner-grade fixes: Albrecher, Mayer, Schoutens, Tistaert (2007) gives the "Heston-trap" reparameterization that resolves the branch-cut issue; Fang and Oosterlee (2008) give the COS method, a Fourier-cosine series expansion that is the production standard for stable, fast Heston pricing.


This chapter develops Heston rigorously, derives the characteristic function, introduces both production fixes, and presents Maya Chen's second Calibration Diary entry, which documents the deployment of the Heston-trap reparameterization at Westbridge in March 2025.


## 9.1 The Heston SDE


Under the risk-neutral measure $\mathbb{Q}$
$dS_t = (r - q) S_t\, dt + \sqrt{v_t}\, S_t\, dW_t^S,$