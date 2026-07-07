# Chapter 5: The Derivative — Instantaneous Change


A car is moving down a highway. After two hours, you read the odometer: you've traveled 150 miles. Your average speed was 75 miles per hour. But at this very instant — right now — are you going exactly 75 mph? Almost certainly not. You may have slowed to 60 in a construction zone, sped to 80 on an open stretch, or been stopped at a red light at some point.


The odometer tells you *total distance*. The speedometer tells you something fundamentally different: your speed *right now*, at this instant. Not over an hour. Not over a minute. At this precise moment.


The mathematical concept that captures "right now" is the **derivative**. It is the single most important idea in all of calculus, and every concept in the rest of this book — optimization, curve sketching, integration, differential equations, multivariable calculus, gradient descent — is built on top of it.


## 5.1 The Slope Problem and the Tangent Line


In Chapter 1, we learned that the slope of a line through two points $(x_1, y_1)$
$m = \frac{y_2 - y_1}{x_2 - x_1} = \frac{\Delta y}{\Delta x}$. Compute $f'(x)$