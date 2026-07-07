# Chapter 8: The Multiplier — Why a 1 USD Increase in G Raises GDP by More than 1 USD


A perennial puzzle for newcomers to macroeconomics: how can a 100 billion USD increase in government spending generate, say, 150 billion USD in additional GDP? Where does the extra 50 billion come from? Is the government conjuring up output from nothing?


The answer, and the mechanism behind it, is the **multiplier**. The 100 billion in new government spending circulates through the economy several times before it fully leaks out. The first round of spending is the government's 100 billion. The recipients of that 100 billion (workers, suppliers, contractors) spend much of it on their own consumption, which is income to other workers and firms, who spend much of that. The total spending generated is a geometric sum that exceeds the initial injection, because the dollars cycle through the circular flow multiple times before finally leaking out as savings, taxes, or imports.


This chapter computes the multiplier precisely, traces the round-by-round mechanism, identifies why real-world multipliers are smaller than the simple formula predicts, and explains why the multiplier varies by economic regime. The multiplier is **Loop 2 of the Loop Library**, built directly onto the circular-flow architecture of chapter 6.


## 8.1 The Round-by-Round Mechanism


Suppose the government spends 100 billion USD on a new bridge. The 100 billion shows up directly as GDP (a government purchase of structures). But this is only round 1.


The 100 billion flows out of the government as payments to construction firms, which in turn pay workers, suppliers, and shareholders. By the time it has fully circulated through firms' books, the entire 100 billion becomes someone's income — wages, profits, and supplier revenue all add up to the 100 billion in payments. **For this benchmark derivation, assume all firm receipts pass through to households as factor income with no retained profits and no leakage to taxes or imports**; §8.3 reintroduces those real-world leakages, which shrink the multiplier. Under this benchmark, households receive 100 billion of new income with marginal propensity to consume MPC = 0.7 and spend 70 percent of it on new consumption: 70 billion in round 2.


That 70 billion is revenue to a new wave of firms (restaurants, grocery stores, retailers). It becomes income for *their* workers, suppliers, and shareholders. Those recipients spend MPC × 70 = 49 billion in round 3.


That 49 billion becomes income for a third wave, who spend 0.7 × 49 ≈ 34.3 billion in round 4. And so on.


Each round is 70 percent of the previous round, because each round generates income that gets partly consumed (70 percent) and partly saved (30 percent). The saved portion leaks out of the circular flow. The geometric series of spending rounds converges:


$100 + 100 \cdot \text{MPC} + 100 \cdot \text{MPC}^2 + 100 \cdot \text{MPC}^3 + \ldots = \frac{100}{1 - \text{MPC}}$← PreviousAD as a Sum of Loops — $C + I + G + (X - M)$, Each Itself a LoopNext →SRAS as Expectations-Driven — Sticky Wages, Sticky Prices, and Why Slope ≠ Infinite•*Deep recession: 1.5-2.5. Normal times: 0.5-1.0. Tight conditions: near zero. Same fiscal action, very different effects. Chapter 9 turns to the supply side — want to see why SRAS is neither flat nor vertical?

Download FreeSocratopia · No reading required · No language barrier