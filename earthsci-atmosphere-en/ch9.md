# Chapter 9: Baroclinic Instability and Mid-Latitude Storms


Chapter 8 described the midlatitude cyclone with the Bergen School's vocabulary of air masses and fronts, and ended on a promissory note: the storms exist *because* of the temperature contrast across the polar front, and they die when occlusion consumes it. But description is not explanation. *Why* does a smooth polar front spontaneously buckle into a storm? Why do storms have the size they do, a thousand or two kilometres, rather than ten or ten thousand? Why do they form preferentially in certain regions and march along preferred tracks? The answer is one of the deepest ideas in atmospheric dynamics: **baroclinic instability**, the mechanism by which the energy stored in the equator-to-pole temperature gradient is released as growing waves, the cyclones themselves.


This is the fourth of the book's hard chapters, and conceptually the most abstract so far, because the instability is not something you can point to in a single observation; it is a tendency of the whole flow. We will keep the mathematics light and the physics central, following the spirit of the canonical models of Jule Charney (1947) and Eric Eady (1949) without their full machinery. The payoff is a genuine understanding of where storms come from, which then explains storm tracks, explosive cyclogenesis, and the atmosphere's chaotic poleward heat transport.


## 9.1 Stored Energy in a Tilted Atmosphere


Start with energy. Chapter 4 taught us that a fluid is unstable when denser material sits above lighter material, because the arrangement can release potential energy by overturning. The midlatitude atmosphere is not unstable in that simple vertical sense, on average it is statically stable, with potential temperature increasing upward. Yet it harbors a different, more subtle store of energy.


Picture the midlatitudes in cross-section from equator to pole. Warm, light air lies to the south; cold, dense air lies to the north. The surfaces of constant density (and constant potential temperature) are not horizontal; they *tilt*, sloping upward toward the pole, because the cold northern air is denser and sits lower while the warm southern air bulges higher. This tilted arrangement stores energy. If a parcel of cold polar air could slide *downward and equatorward* along a path shallower than the tilt, while a parcel of warm subtropical air slid *upward and poleward*, the center of mass of the whole system would drop, releasing potential energy, even though no parcel is locally buoyant in the simple vertical sense.


### Definition: Available Potential Energy


**Available potential energy (APE)** is the portion of the atmosphere's potential energy that can be converted into the kinetic energy of winds by rearranging air along sloping surfaces, flattening the tilt of the density surfaces. In the midlatitudes it is stored in the equator-to-pole temperature gradient.


In plain language: APE is the energy locked up in the tilt. A storm is the atmosphere cashing in this energy by partially flattening the tilt, sliding cold air down and equatorward, warm air up and poleward, and converting the released potential energy into the kinetic energy of its winds. The total store is vast; only a fraction is "available," because the rearrangement must obey the constraints of rotation and stratification, but that fraction is more than enough to power the world's storms.


The key word is *baroclinic*. A fluid is **barotropic** when its density depends only on pressure, so surfaces of constant pressure and constant density coincide and there is no tilt to exploit. A fluid is **baroclinic** when density depends on temperature as well, so the surfaces are tilted relative to one another, exactly the midlatitude situation. Baroclinicity is the geometric signature of stored APE, and where the atmosphere is strongly baroclinic, the polar front, it is primed to release that energy. This also connects directly to Chapter 7: thermal wind balance is just the statement that a baroclinic (tilted) atmosphere *must* have vertical wind shear, so the presence of the jet's shear and the presence of APE are two faces of the same baroclinicity.


## 9.2 The Instability: How a Small Wave Grows


A store of energy is not enough; there must be a way to release it that *grows*. Baroclinic instability is precisely such a mechanism: a small wavy perturbation on the front taps the APE in a way that feeds its own growth, amplifying exponentially.


### Definition: Baroclinic Instability


**Baroclinic instability** is the process by which small wavelike disturbances on a baroclinic (vertically sheared, horizontally temperature-graded) flow grow by converting available potential energy into kinetic energy. It is the dynamical origin of extratropical cyclones.


In plain language: nudge the polar front into a gentle wave. On the wave's eastern side, the flow tips poleward, carrying warm air up and toward the pole; on its western side, the flow tips equatorward, carrying cold air down and toward the equator. This is exactly the energy-releasing rearrangement of §9.1, so the wave extracts APE and gains kinetic energy, which makes the wave bigger, which lets it extract APE faster. The disturbance grows on its own stored fuel. Crucially, the growth is fastest for waves of a particular size, set by rotation and stratification, on the order of 1000 to a few thousand kilometres, which is precisely the observed size of extratropical cyclones. The atmosphere "selects" the storm scale because that is the scale that grows fastest.


The canonical theories made this rigorous. Jule Charney in 1947 and Eric Eady in 1949 (Eady's being the simpler, cleaner model) showed mathematically that a baroclinic flow with vertical shear is unstable to waves, derived the most-unstable wavelength and the growth rate, and thereby explained the size and the few-day development time of real cyclones from first principles. Their work converted the Bergen School's *description* of the cyclone life cycle into a *prediction*: storms of roughly the observed size and timescale are an inevitable consequence of a sheared, baroclinic midlatitude atmosphere. It was one of the founding achievements of dynamical meteorology and of the numerical weather prediction that followed.


### Common Misconception


Baroclinic instability is sometimes conflated with the *convective* (static) instability of Chapter 4, the kind that builds thunderstorms when warm air sits under cold. They are different in scale and mechanism. Convective instability is *vertical*: it acts on small scales (kilometres), over minutes to hours, releasing energy when a locally buoyant parcel rises. Baroclinic instability is *slantwise* and large-scale: it acts on thousands of kilometres, over days, releasing the APE stored in the horizontal temperature gradient by sliding air along gently tilted paths, and it fundamentally requires rotation to set its scale. A thunderstorm is convective instability; a continent-spanning winter cyclone is baroclinic instability. The two can coexist (a baroclinic cyclone often spawns convective thunderstorms along its cold front), but their physics, scales, and energy sources are distinct.


## 9.3 Storm Tracks: Where the Instability Lives


If baroclinic instability needs strong baroclinicity (sharp temperature gradients and strong shear), then storms should form preferentially where those conditions are strongest. They do, and the result is the world's **storm tracks**.


### Definition: Storm Track


A **storm track** is a geographically preferred corridor where extratropical cyclones repeatedly form, intensify, and travel, anchored to regions of strong baroclinicity beneath the jet stream.


In plain language: storms are not scattered randomly; they form on assembly lines. The major Northern Hemisphere tracks are:


- **The North Atlantic storm track.** Cyclones develop off the east coast of North America, near Newfoundland, where cold continental air meets the warm Gulf Stream and the temperature contrast is fierce. They intensify and propagate east-northeast across the Atlantic, bringing the procession of storms that dominates northwestern European weather, then decay over Europe. The track peaks in winter, when the temperature contrast (and thus the baroclinicity) is strongest.
- **The North Pacific storm track.** Similarly, cyclones develop in the lee of Asia and over the Kuroshio current's warm waters, then travel east toward North America.
- **The Southern Ocean storm track.** Encircling the globe continuously around 50 to 60° S, where there is little land to interrupt it, this track produces the year-round procession of storms behind the "Roaring Forties" and "Furious Fifties."


Two features deserve emphasis. First, the tracks sit just downstream of where cold continental air flows out over warm western-boundary ocean currents (the Gulf Stream, the Kuroshio), because that juxtaposition creates the sharpest temperature contrast and hence the strongest baroclinicity, this is Thread C, the ocean priming the atmosphere's storms. Second, the tracks follow the jet, because the jet *is* the wind expression of the same baroclinicity (thermal wind, Chapter 7), and the jet both marks the unstable zone and steers the storms that form there.


## 9.4 Explosive Cyclogenesis: Bomb Cyclones


Most extratropical cyclones deepen over a day or two. But some intensify with startling speed, deepening so fast that forecasters gave them a dramatic name.


### Definition: Bomb Cyclone (Explosive Cyclogenesis)


A **bomb cyclone** is an extratropical cyclone whose central pressure drops by at least 24 hPa in 24 hours (at 60° latitude; the threshold is latitude-adjusted). Such "explosive cyclogenesis" produces hurricane-force winds and dangerous seas.


In plain language: a bomb cyclone is a midlatitude storm on overdrive, deepening explosively as its winds spin up. The conditions that produce them combine the baroclinic energy source with extra fuel. They occur most often in winter, over the warm western-boundary currents (the Gulf Stream, the Kuroshio), where the air-sea temperature contrast is extreme and the ocean supplies abundant heat and moisture to the developing storm. The latent heat released as that moisture condenses (Chapter 5) adds to the baroclinic energy release, accelerating the deepening. So a bomb cyclone is baroclinic instability *plus* a strong dose of oceanic heat and latent-heat release, another instance of Thread C: the ocean turning a routine storm into a violent one.


A related but distinct beast is the **polar low**: a small (a few hundred kilometres), intense cyclone that forms over the ocean in cold polar air outbreaks, often when very cold air streams over relatively warm open water. Polar lows draw on both baroclinic and convective energy and can produce dangerous winds and snow, yet they are small and short-lived, which makes them notoriously hard to forecast, a frontier the prediction discussion of Chapter 23 revisits.


## 9.5 Storms as the Atmosphere's Heat Conveyor


We can now close the loop opened in Chapter 3. The energy budget demanded poleward heat transport; the Hadley cell handles the tropics but fails beyond 30°; and we promised that midlatitude *eddies* carry the heat where a smooth cell cannot. Baroclinic instability is the mechanism that creates those eddies. Each growing cyclone, by sliding warm air poleward-and-up and cold air equatorward-and-down, performs exactly the rearrangement that transports heat toward the pole. The storms are not incidental disturbances on top of the "real" circulation; in the midlatitudes, the storms *are* the circulation's heat-transport mechanism. The time-averaged Ferrel cell of Chapter 6, we can now see, is just the statistical residue of countless such eddies doing their poleward work.


This reframes the whole midlatitude atmosphere. The equator-pole temperature gradient continually builds APE; baroclinic instability continually releases it as storms; the storms transport heat poleward, which partially flattens the gradient; and the differential solar heating rebuilds it. Weather, in the midlatitudes, is the visible churning of this energy cycle. It is also why midlatitude weather is fundamentally a sequence of discrete, growing-and-decaying eddies rather than a steady flow, and, as Chapter 23 will argue, why its predictability is limited: the instability that powers the storms also amplifies the tiny uncertainties in their initial state.


## 9.6 Exercises


### Concept Check


**Q1.** What is the energy source for an extratropical cyclone, and in what geometric arrangement of the atmosphere is that energy stored?


**Answer:** The energy source is available potential energy (APE), stored in the equator-to-pole horizontal temperature gradient. Geometrically, it is stored in the *tilt* of the surfaces of constant density and potential temperature: warm, light air to the south sits higher, cold, dense air to the north sits lower, so the surfaces slope upward toward the pole. A storm releases this energy by partially flattening the tilt, sliding cold air down and equatorward and warm air up and poleward, converting potential energy into the kinetic energy of its winds.


**Q2.** Distinguish baroclinic instability from the convective (static) instability of Chapter 4 in terms of scale, timescale, and direction of the energy-releasing motion.


**Answer:** Convective instability is small-scale (kilometres), fast (minutes to hours), and releases energy through *vertical* motion of locally buoyant parcels; it builds thunderstorms. Baroclinic instability is large-scale (thousands of kilometres), slow (days), and releases energy through *slantwise* motion of air sliding along gently tilted density surfaces; it builds extratropical cyclones and requires rotation to set its preferred scale. One acts on a buoyant parcel rising straight up; the other acts on the whole sheared, temperature-graded flow rearranging itself sideways and slantwise.


**Q3.** Why do extratropical cyclones have a characteristic size of roughly one to a few thousand kilometres, rather than being much smaller or much larger?


**Answer:** Baroclinic instability grows fastest at a particular wavelength, set by the rotation rate (through the Coriolis parameter) and the atmosphere's stratification. Waves much smaller or much larger than this most-unstable scale grow more slowly or not at all, so the fastest-growing waves, around 1000 to a few thousand kilometres, dominate and become the observed cyclones. The Charney and Eady models derived this preferred scale mathematically, explaining why storms come in the size they do; the atmosphere effectively "selects" the storm scale as the one that extracts available potential energy most efficiently.


### Application Problems


**Q1.** A cyclone over the North Atlantic deepens from a central pressure of 1000 hPa to 970 hPa in 18 hours. Determine whether it qualifies as a "bomb" (24 hPa per 24 hours, at 60° latitude), and identify the oceanic feature most likely supplying extra energy.


Hint
Convert the observed deepening rate to a 24-hour equivalent and compare to 24 hPa.


**Answer:** The storm deepened 30 hPa in 18 hours, a rate of $30/18 = 1.67$
**Q2.** The North Atlantic and North Pacific storm tracks both peak in *winter*. Using the idea that baroclinic instability strengthens with the temperature gradient, explain why, and predict how the storm tracks would respond if the Arctic warmed much faster than the midlatitudes.


Hint
What happens to the equator-to-pole temperature contrast in winter, and what does baroclinic instability need?


**Answer:** In winter the poles cool dramatically while the tropics cool only modestly, so the equator-to-pole temperature gradient is much steeper than in summer. Baroclinic instability feeds on this gradient (it is the source of available potential energy and, via thermal wind, of the jet's shear), so a steeper winter gradient means stronger baroclinicity, a stronger jet, and more vigorous, more frequent cyclones, hence the winter peak in storm-track activity. If the Arctic warmed much faster than the midlatitudes (Arctic amplification), the *lower-tropospheric* equator-to-pole temperature gradient would weaken, which would tend to reduce baroclinicity and could weaken or shift the storm tracks. The full response is complicated, because the gradient in the upper troposphere can behave differently (the tropical upper troposphere warms strongly under greenhouse forcing), and the two effects compete, which is part of why projected storm-track changes are uncertain, a point Chapter 22 takes up.


**Q3.** Explain quantitatively why storm tracks sit just *downstream* (east) of the regions where cold continental air first flows out over the warm Gulf Stream and Kuroshio, rather than directly over the coastline.


Hint
Cyclones need time to grow as they travel; baroclinic growth is exponential over a day or more. Combine the storm's propagation speed with the growth timescale.


**Answer:** Baroclinic instability creates the *sharpest* temperature contrast right where cold continental air first meets the warm ocean current, near the coast, so that is where disturbances begin to tap the available potential energy. But baroclinic growth is exponential with a timescale of about a day, and the developing cyclone is simultaneously being carried east-northeast by the steering flow at, say, 15 to 20 m/s. Over the day or so it takes a small wave to amplify into a recognizable, deep cyclone, it travels roughly $15 \text{ m/s} \times 86{,}400 \text{ s} \approx 1.3\times10^6$
### Think Deeper


**Q1.** Charney (1947) and Eady (1949) turned the Bergen School's *descriptive* cyclone life cycle into a *predictive* theory by deriving the storms' preferred size and growth rate from the equations of a rotating, stratified, sheared fluid. Why was deriving the *scale* of storms such an important step, and how does the existence of a "most unstable wavelength" connect to the broader project of numerical weather prediction that followed?


**Discussion:** Deriving the scale mattered because a theory that merely says "the front is unstable" cannot predict anything quantitative, whereas a theory that says "disturbances of about 3000 to 4000 km wavelength grow fastest, doubling roughly every day" makes sharp, testable claims that match observed cyclone size and development time. This transformed the cyclone from a phenomenon to be cataloged into a solution of known equations, placing midlatitude weather within deterministic physics. The connection to numerical weather prediction is direct and historical. If storms are solutions of the fluid equations, then integrating those equations forward from an observed initial state should *predict* the storms, which is exactly the program Lewis Fry Richardson imagined in 1922 (Chapter 23) and that became practical with electronic computers around 1950, when Charney himself helped produce the first successful numerical forecasts. The existence of a most-unstable wavelength also told modelers what spatial resolution they needed (fine enough to represent ~1000 km waves) and warned them, through the exponential growth, that small initial errors would amplify, foreshadowing the predictability limits Lorenz would formalize. In short, baroclinic-instability theory is the bridge between understanding *why* storms exist and computing *when and where* the next one will strike, and it is one of the clearest cases in the book of mechanism (the instability) enabling prediction (the forecast).


**Q2.** We argued that in the midlatitudes "the storms *are* the circulation's heat-transport mechanism," and that the smooth Ferrel cell is merely a statistical residue of many eddies. Contrast this with the tropical Hadley cell, which transports heat as a genuine, coherent overturning. Why does the atmosphere transport heat by *organized cells* in the tropics but by *disorganized eddies* in the midlatitudes, and what does this difference reveal about the role of rotation?


**Discussion:** The difference comes down to how strongly rotation constrains the flow at each latitude, which is set by the Coriolis parameter $f = 2\Omega\sin\varphi$
## Chapter Summary


This chapter supplied the dynamical engine behind Chapter 8's descriptive cyclone. The midlatitude atmosphere stores available potential energy in the tilted density surfaces of its equator-to-pole temperature gradient, a baroclinic arrangement that is the same baroclinicity expressed by the jet's thermal-wind shear. Baroclinic instability is the mechanism that releases this energy: small waves on the front grow exponentially by sliding warm air up-and-poleward and cold air down-and-equatorward, with the fastest growth at the ~1000 to a few thousand kilometre scale of real storms, the result Charney (1947) and Eady (1949) derived from first principles. This explained the storm tracks (anchored where cold air meets warm western-boundary currents, Thread C), the explosive bomb cyclones (baroclinic growth supercharged by oceanic heat and latent-heat release), and the small, stubborn polar lows. Finally, we identified the storms themselves as the midlatitude atmosphere's poleward heat conveyor, completing the energy-transport story begun in Chapter 3.


The Charney-Eady theory is Thread B's anchor here, the moment dynamical meteorology turned description into prediction and opened the door to numerical forecasting. We have now explained where midlatitude storms come from and how they move heat; what remains is to turn their organized ascent into the clouds, rain, and snow we actually experience. Chapter 10 takes up cloud microphysics and precipitation, from how a droplet nucleates to how a thundercloud builds the charge that becomes lightning, completing the midlatitude-weather arc of Part III.


---

© Socratopia — socratopia.app← PreviousAir Masses, Fronts, and CyclonesNext →Clouds, Precipitation, and Convection•*Charney in 1947 and Eady in 1949 derived storm scale from first principles, the moment dynamical meteorology turned description into prediction. Every cyclone is really the atmosphere's poleward heat conveyor. The next chapter turns this rising motion into actual clouds and rain. Want to keep going?

Download FreeSocratopia · No reading required · No language barrier