# Chapter 1: The Dungeon Crawler Starts Here — Vectors as the Atomic Unit of Game State


You open your engine of choice. You create an empty scene. You drag in a sprite of a knight and call it the player. You write four lines of code:


```
if input.up:    player.y -= 1
if input.down:  player.y += 1
if input.left:  player.x -= 1
if input.right: player.x += 1
```


You hit play. The knight moves. You feel powerful.


Then you press the up arrow and the right arrow at the same time. The knight moves diagonally, but faster — visibly faster than when you press just one direction. You squint at the screen. You add a `print` statement. You discover that pressing two keys gives the knight $\sqrt{2}$ times its normal speed. You google "how to fix diagonal movement speed unity" and find seventeen Stack Overflow answers, all of which say "normalize the input vector." None of them say what a vector is, or why normalizing fixes the problem, or what the math is doing.