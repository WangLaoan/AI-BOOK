# Chapter 3: CAPM — Theory, Evidence, Practice (Workflow-Centered)


A long-only fundamental equity fund's risk officer keeps two browser tabs open through the trading day. The first is a real-time portfolio risk dashboard maintained by the firm's risk-systems vendor: estimated beta to the benchmark, ex-ante predicted tracking error, factor exposures across the standard set (value, size, momentum, quality, low volatility, growth), and a heatmap of single-name contributions to total active risk. The second is a simpler internal sheet: yesterday's realized return relative to benchmark, decomposed into stock selection effect, sector allocation effect, currency effect, and a residual that flags whatever happened that the model did not predict.


The first dashboard is full of beta. The risk officer reads it many times a day. She uses it to confirm that the portfolio is within its tracking-error budget, that no single factor exposure has drifted beyond its IPS-specified band, that the most concentrated single names are within position limits. She does not use any of these numbers to forecast returns. She uses them to characterize *what risk the portfolio has taken* and to compare that risk to what the portfolio's mandate permits.


The second dashboard contains no beta. It is built to answer the question: did our stock picks add value relative to the benchmark, controlling for the systematic exposures we knew we had?


This separation of beta as a risk-attribution tool from beta as a return-forecasting tool is the most important practical fact about CAPM. CAPM derived its fame from being a theory of expected returns. Practitioners use it instead as a vocabulary for risk attribution. The theory and the practice point in different directions, and the rest of this chapter is about how to reconcile them.


## 3.1 The CAPM derivation


In Chapter 2, the two-fund separation theorem under universal-investor assumptions implied that every investor holds some weighted combination of the risk-free asset and the tangency portfolio. With market clearing, the tangency portfolio must equal the market portfolio. CAPM is what follows.


**CAPM equation.** For any asset $i$
$\mathbb{E}[r_i] - r_f = \beta_i (\mathbb{E}[r_m] - r_f)$, which for a typical single stock is in the range of 0.15 to 0.30. That means a stock whose true beta is 1.0 might have an estimated beta anywhere between 0.7 and 1.3 from a single 60-month sample.