# Chapter 9: Interest-Rate Risk II: Convexity and the Honest Limits of Duration


Chapter 8 left us with a small, stubborn discrepancy. Duration estimated our bond's price change well, but not perfectly, and the error always ran the same way: the true price came out *above* the straight-line estimate, whether yields rose or fell. That is not a defect to paper over. It is the signature of something real, and an honest analyst chases it down rather than rounding it away. This chapter does two things, both central to becoming someone the tools serve rather than fool. First, it explains and measures the curvature that duration misses, a quantity called **convexity**, and uses it to sharpen the price estimate. Second, and just as important, it comes fully clean about the *limits* of every duration measure: which one to use when, what each silently assumes, and exactly where each one breaks.


This is **Thread C** at its peak. The recurring lesson of the whole book, that a model is a map and not the territory, is nowhere more concrete than here. Duration is a wonderful map of interest-rate risk, and a candidate who treats it as the territory will misprice a large yield move, misjudge a callable bond, and be blindsided by a curve that twists instead of shifting. We will name each limitation in the same breath as the tool, because that is the only honest way to use it.


## 9.1 Why duration misses: the price-yield curve bends


Recall the picture from Chapter 3: plot a bond's price against its yield, and you do not get a straight line. You get a curve that bows toward the origin, steep at low yields and flattening at high yields. Duration is the *slope* of that curve at the current yield, a straight tangent line touching the curve at one point. For a tiny yield move, the tangent and the curve nearly coincide, so duration is accurate. For a larger move, the curve pulls away from its tangent, and because the curve is convex (bowed), it always lies *above* the tangent line on both sides. That is exactly why the true price exceeded the duration estimate in every case last chapter: the real price sits on the curve, and the curve is above its own tangent.


This geometry has a pleasant consequence for bondholders. Because the price-yield curve is convex, when yields fall the price rises by *more* than duration predicts, and when yields rise the price falls by *less* than duration predicts. The curvature works in the investor's favor on both sides. That favorable curvature has a name and a number.


### Definition: Convexity


**Convexity** measures the curvature of the price-yield relationship, the degree to which a bond's price change deviates from the straight-line duration estimate. For an annual-pay bond at per-period yield $y$
$C = \frac{1}{P}\sum_{t=1}^{n} \frac{t(t+1)\,C_t}{(1+y)^{t+2}},$