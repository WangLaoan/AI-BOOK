# Chapter 7: Orbital Mechanics — Kepler Applied


The planets around the Sun, moons around planets, stars around the galactic center, and exoplanets around their host stars all obey the same three laws. These laws were first formulated — empirically, without a theory of why they worked — by Johannes Kepler between 1609 and 1619, based on the meticulous observations of Tycho Brahe. They are among the most striking achievements in the history of science. They were, much later, shown by Isaac Newton (1687) to follow from a single deeper law: universal gravitation.


The central questions of this chapter are: **what are Kepler's three laws, and why should we take them seriously as universal?** **How do they follow from Newton's gravity?** **And how do we use them as a toolkit throughout the rest of the book — to measure stellar masses, to detect exoplanets, to understand binary systems, and to scale the distance ladder?**


## 7.1 The Historical Puzzle and Kepler's Breakthrough


Before 1609, the dominant astronomical model was Ptolemy's — circular orbits with epicycles, refined over the centuries into a wonderfully flexible but increasingly complicated scheme. Nicolaus Copernicus in 1543 had placed the Sun rather than the Earth at the center, but he retained circular orbits — an aesthetic commitment he inherited from Greek astronomy — and his model was not significantly more accurate than Ptolemy's.


Kepler had an unusual advantage: Tycho Brahe's naked-eye observations, the most accurate ever made, particularly of the motion of Mars. Mars is the easiest planet to catch breaking circular expectations — its orbit is noticeably more eccentric than Venus's or Earth's. After years of painstaking analysis, Kepler was forced to abandon circular orbits altogether. Starting from data, he deduced that Mars moves on an ellipse, with the Sun at one focus.


This was a revolutionary step not just in physics but in scientific reasoning. Kepler's ellipse hypothesis had no theoretical justification in his day — no deeper law said orbits *should* be elliptical. He derived it purely from the data, and it fit with devastating accuracy.


### Definition: Ellipse


An **ellipse** is the set of points in a plane for which the sum of the distances to two fixed points (the **foci**) is constant. A circle is the special case in which the two foci coincide.


The **semi-major axis** $a$
Most planetary orbits in our solar system have small eccentricity — Earth's is 0.017 (nearly circular), Mars's is 0.093 (clearly elliptical), Mercury's is 0.206 (strikingly elliptical). Comets have much larger eccentricities; Halley's Comet has $e = 0.967$
## 7.2 Kepler's Three Laws


### Kepler's First Law (1609)


**The orbit of every planet is an ellipse, with the Sun at one focus.**


There is nothing at the other focus. This was the breakthrough — circles were wrong; the focus-position of the Sun matters. A planet at different points in its orbit is at different distances from the Sun.


### Kepler's Second Law (1609)


**A line from the Sun to a planet sweeps out equal areas in equal times.**


Since the planet is on an ellipse, the line between Sun and planet changes in length as the planet moves. If that line is long (planet far from Sun), the planet must move slowly for the swept-out area to accumulate at a constant rate. If the line is short (planet near Sun), the planet must move fast. This is therefore a statement that **planets move faster when they are closer to the Sun** — specifically, in a way that keeps the "areal velocity" constant.


Kepler's Second Law turns out, when we understand it deeper, to be equivalent to **conservation of angular momentum**. A planet's angular momentum about the Sun is $L = m r v_\perp$
### Kepler's Third Law (1619)


**The square of a planet's orbital period $T$


$T^2 \propto a^3.$