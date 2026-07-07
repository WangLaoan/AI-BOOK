# Chapter 4: Ekman Layers and Surface Transport


In 1893 the Norwegian explorer Fridtjof Nansen deliberately froze his ship, the *Fram*, into the Arctic pack ice, intending to drift with the ice across the polar sea and prove that a current carried it. He was right about the drift, but he noticed something he could not explain: the ice, pushed by the wind, did not travel in the direction the wind blew. It consistently drifted 20 to 40 degrees to the *right* of the wind. Nansen, no theorist, described the puzzle to colleagues, and a young Swedish student named Vagn Walfrid Ekman took it up. In 1905 Ekman published the solution, a piece of physics so clean and so surprising that it remains the foundation of how we understand the wind-driven ocean. This chapter is built around Ekman's result and its consequences, which turn out to include nothing less than the origin of the great subtropical gyres.


The puzzle Nansen posed is the one we flagged in Chapter 2 and promised to resolve: wind-driven water does not flow downwind. We now have the tool to explain it, the Coriolis balance from Chapter 3, and we will find that the answer comes in two parts that must never be confused. The water at the very surface moves at 45 degrees to the wind. But the *net transport* of the whole wind-driven layer, summed over its depth, is at 90 degrees to the wind. Holding those two numbers apart, 45 for the surface, 90 for the transport, is the discipline of this chapter, and confusing them is one of the classic errors in reading ocean circulation.


## 4.1 Ekman's Problem and the Spiral


Ekman asked a precisely posed question. Suppose a steady wind blows forever over an ocean that is infinitely deep and uniform in density, on a rotating Earth. What is the resulting motion of the water as a function of depth? The idealization, infinite depth, steady wind, no density variation, strips the problem to its essence, and from it Ekman extracted an exact answer.


The physics is a three-way balance. The wind exerts its stress on the very top of the water (Chapter 2). That stress is communicated downward from one layer of water to the next by friction (turbulent viscosity). And every moving layer is deflected by Coriolis (Chapter 3). Ekman solved for the velocity at every depth such that, in each thin layer, the frictional stress passed down from above, the frictional stress passed to the layer below, and the Coriolis deflection all balance.


The result is the famous **Ekman spiral**. At the surface, the water moves not downwind but at 45 degrees to the right of the wind (in the Northern Hemisphere). (Nansen's ice drifted 20 to 40 degrees to the right, in the same sense as Ekman's surface water, though ice drift and the water's own surface angle are not identical quantities, another sign that the spiral's details are fragile while its transport is robust.) Just below the surface, the water moves a little more to the right and a little slower. Deeper still, more to the right and slower yet. The velocity vector rotates steadily clockwise (NH) and shrinks exponentially with depth, tracing a spiral. By a depth of perhaps 50 to 100 meters in the real ocean, the **Ekman layer depth**, the motion has died away to almost nothing, and at the Ekman layer depth itself the water moves opposite to the surface flow, reduced to a few percent of the surface speed.


### Definition: Ekman Spiral and Ekman Layer


The **Ekman spiral** is the theoretical velocity profile of wind-driven flow in a rotating ocean: the surface current is 45° to the right of the wind (NH), and with increasing depth the velocity rotates further clockwise (NH) and decreases exponentially. The **Ekman layer** is the surface layer (typically tens of meters thick) over which this wind-driven, rotation-deflected flow occurs.


In plain language: the wind sets the top of the water moving at 45° to its right, and each deeper slice of water is turned a bit further right and moves a bit slower, like a deck of cards fanned and twisted, until the wind's influence fades out a few tens of meters down.


The real ocean rarely shows a textbook-perfect spiral, because the turbulent viscosity is not constant and the wind is not steady. But the *average* behavior, observed with careful current measurements and confirmed many times since the 1980s, matches Ekman's prediction well: surface flow to the right of the wind, rotating and weakening with depth. Ekman's idealized problem captures the real ocean's essential response.


## 4.2 The Quantity That Matters: Ekman Transport


The spiral is elegant, but for understanding the ocean's circulation we rarely need the velocity at each depth. What matters is the *total* water carried by the wind-driven layer, the sum (integral) of all those spiraling velocities over the full depth of the Ekman layer. This sum is the **Ekman transport**, and it has a beautifully simple form.


When you add up the spiral, the eastward and westward, northward and southward contributions of all the layers, almost everything cancels except a single net result: the depth-integrated transport points exactly 90 degrees to the right of the wind (NH), and its magnitude is


$V_{\text{Ek}} = \frac{\tau}{\rho_0 f}$; for the zonal case with $f$