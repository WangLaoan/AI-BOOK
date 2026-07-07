# Chapter 8: Spreading Processes on Networks


> **Background needed:** Differential equations at a qualitative level; networks from Chapters 6–7. See Appendix A.1.4.


In late 2019 and early 2020, a respiratory virus jumped from a bat reservoir into a human population in Wuhan, China. Within three months, it had spread to nearly every country in the world. Within six months, it had infected tens of millions of people. The COVID-19 pandemic was a global crisis with many causes (some biological, some political, some logistical), but at its mathematical core was a single classical model from epidemiology, the SIR model, modified to run on the network of human contacts.


Public-health agencies around the world tried, with mixed success, to use these models to forecast outbreak trajectories and evaluate intervention strategies. Some forecasts were impressive: the early predictions of exponential growth in March 2020 were correct, and the relative effectiveness of mask mandates and lockdowns matched model expectations reasonably well. Many forecasts were poor: nearly every model in March 2020 predicted that the pandemic would burn through the population within six months, but the dynamics of repeated waves driven by behavioral feedback and viral evolution were much more complicated than the early models captured. Chapter 17 will revisit this honestly.


This chapter develops the mathematics of how things spread through populations and across networks. The classical "things" are infectious diseases, but the same machinery applies to information, opinions, behaviors, technological innovations, and even the cascading failures of power grids and financial systems. The chapter has four jobs. First, develop the SIR model in its classical (well-mixed-population) form and define the basic reproduction number $R_0$
By the end of the chapter you should be able to: write down the SIR equations and integrate them numerically; compute $R_0$
## 8.1 The SIR model


The classical model partitions the population into three compartments: *Susceptible* (S, those who can be infected), *Infected* (I, those who are infectious), and *Recovered* (R, those who have been infected and are no longer infectious or susceptible). The total population size $N = S + I + R$
The transitions between compartments are:


These give the differential equations


$\frac{dS}{dt} = -\beta \frac{SI}{N},$← PreviousReal Networks Are Not RandomNext →Phase Transitions•*On a connected scale-free network, no node is too obscure to ignite a cascade and none too central to be safe from one. Chapter 9 builds the formal phase-transition scaffolding under all the threshold phenomena we have met so far.

Download FreeSocratopia · No reading required · No language barrier