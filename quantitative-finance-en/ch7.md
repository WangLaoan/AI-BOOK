# Chapter 7: Local Volatility


Bruno Dupire's 1994 paper *Pricing with a Smile* asked a question of disarming simplicity. Given the implied-vol surface of an equity, is there a diffusion-based model whose dynamics exactly reproduce the surface? The answer is yes, and the model is essentially unique up to gauge freedom. The model is the **local-volatility model**, and the volatility function $\sigma_{\text{loc}}(S, t)$
This chapter develops local volatility as a quoting language, derives Dupire's equation, identifies the trade-off (exact today, wrong tomorrow), and discusses why local vol remains a useful production tool even in 2026, despite its known limitations. The cameo is a Crestwood vol trader's morning critique of why local vol is a fitting device rather than a forecast.


## 7.1 The Idea Behind Local Vol


A pure GBM $dS = \mu S\, dt + \sigma S\, dW$
$dS_t = (r - q) S_t\, dt + \sigma_{\text{loc}}(S_t, t) S_t\, dW_t.$