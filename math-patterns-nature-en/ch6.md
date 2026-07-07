# Chapter 6: Why Honeycombs Are Hexagons


In Chapter 5, we saw that bubbles are spheres because surface tension minimizes surface area, and a sphere is the 3D minimum. Now let's look at a 2D version of the same basic question.


Bees build honeycombs to store honey and raise larvae. They use wax to build the cells, and wax is expensive — it costs a bee significant energy to produce. So bees face a constraint: build cells that hold a fixed volume, tiling a flat surface, using as little wax (that is, as little total wall length) as possible.


What shape should the cells be?


> **Search and See**: Type "honeycomb close up" into any image search engine. Look at the cells. Count how many sides each cell has. Look at where three cells meet — what angle do the walls make?


> *No internet? A honeycomb (available at many grocery stores or farmer's markets) consists of six-sided cells packed edge-to-edge with no gaps. If you look where any three cells meet, three walls come together in a Y-shape, each pair of walls at a 120° angle — exactly one-third of a full circle.*


You'll find that every cell is a hexagon (six sides), and that where three walls meet, they always meet at exactly 120°.


This is not a coincidence.


---


## 6.1 The Tiling Constraint


The first constraint bees face is simple: the cells must tile the flat surface of the comb without gaps. You can't have empty space between cells — that would waste space and structural integrity.


Which regular shapes can tile a flat surface without gaps?


A **regular polygon** is a shape with all sides equal and all angles equal. Regular polygons with 3, 4, 5, 6, and more sides all look reasonable. But which of them can tile a flat surface without any gaps?


The answer depends on their interior angles. For a tiling without gaps, the angles around any meeting point must add up to exactly 360°. This means: the interior angle of the polygon must divide evenly into 360°.


Let's calculate the interior angles of regular polygons:


| Shape | Sides | Interior angle |
|---|---|---|
| Equilateral triangle | 3 | 60° |
| Square | 4 | 90° |
| Regular pentagon | 5 | 108° |
| Regular hexagon | 6 | 120° |
| Regular heptagon | 7 | 128.6° |
| Regular octagon | 8 | 135° |


Interior angle formula for a regular polygon with $n$
$\text{Interior angle} = \frac{(n-2) \times 180°}{n}$. Setting this equal to 1: $s^2 = \frac{4}{\sqrt{3}}$