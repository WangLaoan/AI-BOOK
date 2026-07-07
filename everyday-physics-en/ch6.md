# Chapter 6: How Does GPS Know Where You Are?


You are standing in a city you've never visited. You don't speak the language. You have no map. You are lost.


You pull out your phone, open a maps application, and a blue dot appears — here you are, on a street in an unfamiliar city, located to within a few meters. Within seconds, you have turn-by-turn directions to wherever you want to go.


No one is watching you. No one is tracking you with a camera or a radio. There are no wires connecting you to anything. You are receiving information from space — from a constellation of satellites orbiting at 20,000 kilometers above the Earth's surface — and from that information your phone computes exactly where you are.


This is genuinely astonishing, and it gets more astonishing when you understand the mechanism. GPS doesn't just use physics — it uses Einstein's theory of relativity. Without corrections derived from special and general relativity, GPS would be useless within hours. Your phone performs Einstein's equations thousands of times per second without you knowing.


---


## 6.1 The GPS Constellation


The Global Positioning System consists of (at minimum) 24 operational satellites arranged in six orbital planes, each plane tilted about 55° relative to the equator. The arrangement is designed so that from anywhere on Earth's surface, you can see at least four satellites above the horizon at any time.


These satellites orbit at an altitude of approximately 20,200 kilometers — in a zone called Medium Earth Orbit. At this altitude, each satellite completes one orbit in about 12 hours. They are not geostationary (which would require an altitude of ~35,800 km and would make them appear fixed overhead) — they continuously move across the sky. But there are enough of them, spread across enough orbital planes, that four or more are always visible from any point on Earth's surface.


Each satellite carries an **atomic clock** — a timekeeping device of extraordinary precision. We'll discuss atomic clocks shortly. Each satellite continuously broadcasts a radio signal containing two pieces of information: its identity (which satellite this is), and the precise time at which the signal was transmitted according to its atomic clock.


That's it. The satellite does nothing more. It doesn't listen to you. It doesn't know you exist. It just continuously transmits: "I am satellite number 12, and I transmitted this signal at exactly 12:00:00.000000000 seconds."


Your GPS receiver — your phone — receives these signals from multiple satellites simultaneously. From those signals, it performs a calculation and determines your position. The calculation is pure geometry, but geometry of stunning precision.


---


## 6.2 Distance from Time: The Core Idea


Here is the fundamental principle. If you know when a signal was sent and when it was received, and you know the speed at which it travels, you can calculate how far it traveled.


$\text{distance} = \text{speed} \times \text{time}$← PreviousThe Physics of CookingNext →How Does Your Phone Make Calls?•*Ready to see how four satellites and some relativistic math pinpoint you on a street you've never walked? Let's decode the physics behind that little blue dot.

Download FreeSocratopia · No reading required · No language barrier