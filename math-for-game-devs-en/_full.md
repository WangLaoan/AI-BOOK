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

---

# Chapter 2: The Dot Product as Alignment Detector


The knight from Chapter 1 walks. He has position, velocity, and a sense of which way is forward. He cannot yet ask any of the questions that make a game feel alive: is the enemy in front of me, or behind me? Is this surface lit by the torch, or in shadow? Am I about to walk into the wall head-on, or just brush past it at a grazing angle?


Every one of those questions is a question about **alignment**: how much does one direction line up with another? And it turns out that all of them are answered by a single operation that takes two vectors and produces one number. The number is positive when the vectors point in roughly the same direction, zero when they're perpendicular, and negative when they point in roughly opposite directions. The operation is the dot product. We will spend this chapter understanding it from three angles (algebraic, geometric, and operational) until you can read `dot(a, b)` in any codebase and know what question it is asking.


## 2.1 Building the dot product from a question


Suppose the knight is facing east — direction vector $\hat{\mathbf{f}} = (1, 0)$
Consider the direction-to-enemy, normalized: $\hat{\mathbf{d}} = (d_x, d_y)$
Here is the geometric reasoning. Project the enemy's direction vector onto the knight's facing axis. The projection's length is the $x$
Now suppose the knight rotates to face northeast: $\hat{\mathbf{f}} = (0.707, 0.707)$
A little geometry (or a little algebra; we'll do both) shows that this component is exactly $0.707 \cdot d_x + 0.707 \cdot d_y$
That sum-of-products is the dot product. We've just discovered it by asking one specific game question.


### Definition: Dot product


For two vectors $\mathbf{a} = (a_1, a_2, \ldots, a_n)$
$\mathbf{a} \cdot \mathbf{b} = a_1 b_1 + a_2 b_2 + \cdots + a_n b_n = \sum_{i=1}^{n} a_i b_i$

---

# Chapter 3: The Cross Product as Perpendicular Generator (3D) and Signed-Area Calculator (2D)


The dot product answers "how aligned?" Its partner, the cross product, answers a different question: given two vectors, find a third that is perpendicular to both, with a magnitude that tells you the area of the parallelogram they span. That is what the cross product does in 3D. In 2D, where there is no "third dimension" to be perpendicular to a plane, we have a degenerate but very useful cousin called the **2D pseudo-cross** (or **perp-dot** or **signed area**) which gives a single number whose sign tells you orientation and whose magnitude tells you area.


We need both. The 3D cross product builds surface normals (so we can light surfaces — recall the dot product from Chapter 2 needs unit normals as input). It computes torque in physics. It detects perpendicularity. The 2D pseudo-cross tells us "which side of this line is the point on?" — the question at the heart of polygon containment, triangulation, and the SAT collision algorithm we'll meet in Chapter 14a.


One caveat right up front: the cross product is **not a "rotation detector"**, despite framings you may encounter in introductory tutorials. That phrasing is misleading and isn't how the operation is described in the canonical literature. The cross product is, exactly: perpendicular generator (3D) and signed-area-of-parallelogram (2D and 3D). When we want a rotation we'll need quaternions (Chapter 11a), and the cross product will appear as one of the ingredients, but the cross product on its own is not a rotation.


## 3.1 The 3D cross product, geometric definition


For two vectors $\mathbf{a}$


Three properties, three things to remember. The first one (perpendicularity) is the defining property; the second (the $\sin\theta$
### The handedness wrinkle


A coordinate system is "right-handed" when, after pointing your right thumb along $+x$
The cross-product formula computed componentwise (next section) is the same in both conventions, but the *geometric meaning* of "thumb points up" depends on which hand you used to pick the formula. In a left-handed system, if you mechanically use the right-handed formula, the resulting "normal" points in the opposite direction from where geometric intuition says it should. Engines paper this over by being self-consistent: their cross-product API returns whichever vector their renderer expects for "outward-facing normal." But if you mix engines or porting math from a textbook, this is the most common source of "my lighting is inverted" or "my shadows are on the wrong side" bugs.


The pragmatic rule: when porting code between engines, check the sign of one known cross product (e.g., $(1, 0, 0) \times (0, 1, 0)$
## 3.2 The 3D cross product, algebraic formula


For $\mathbf{a} = (a_1, a_2, a_3)$
$\mathbf{a} \times \mathbf{b} = (a_2 b_3 - a_3 b_2, \; a_3 b_1 - a_1 b_3, \; a_1 b_2 - a_2 b_1)$

---

# Chapter 4: Projection and Rejection — When You Need to Decompose Motion


The knight from Chapter 1 walks. He can now ask alignment questions (Chapter 2's dot product) and orientation questions (Chapter 3's cross). But he still has one beginner-grade behavior: when he walks into a wall, he stops dead. The player can't smoothly skirt around obstacles. In every modern game, the expected behavior is that walking diagonally into a wall makes the character slide along it — preserving the component of motion that's parallel to the wall, canceling only the component that's heading into the wall.


That decomposition ("split this vector into two pieces: one parallel to that direction, one perpendicular") is what projection and rejection do. They are the most-used vector decomposition in game code. Once you can do them, wall-sliding works, slope handling works, the normal-force part of friction works, and a lot of "feels right" character physics falls into place automatically.


## 4.1 The picture


Imagine a vector $\mathbf{v}$
$\mathbf{v}$


So $\mathbf{v} = \mathbf{v}_\parallel + \mathbf{v}_\perp$
For the wall-sliding application: $\mathbf{v}_\parallel$
## 4.2 Computing the projection


The projection of $\mathbf{v}$
$\mathbf{v}_\parallel = \text{proj}_{\hat{\mathbf{n}}}(\mathbf{v}) = (\mathbf{v} \cdot \hat{\mathbf{n}}) \hat{\mathbf{n}}$ — so on a 45° slope, the effective "down-slope" gravity is about 71% of full gravity. (And $|\mathbf{g}_n|$

---

# Chapter 5: Putting It Together — The Vector Mini-Game


We have four chapters' worth of vector mathematics: addition and scaling (Ch 1), the dot product as alignment detector (Ch 2), the cross product and 2D pseudo-cross as perpendicular generator and signed-area calculator (Ch 3), and projection-and-rejection as decomposition (Ch 4). This chapter assembles them. By the end, the dungeon crawler is a complete, if minimal, playable game: a knight who walks around a 2D dungeon, slides along walls instead of stopping at them, faces a direction independently of movement, and is noticed (or not) by enemies whose vision cones we can specify.


Nothing in this chapter is new mathematics. It is integration practice. The point is to see how four operations (addition/scaling, dot product, pseudo-cross, projection) combine into a complete behavior, and to debug the interactions that aren't obvious until you put them together.


## 5.1 The dungeon crawler at the end of Chapter 4


Recall the knight from Chapter 1, who could only walk:


```
class Knight:
    def __init__(self):
        self.position = Vector2(0.0, 0.0)
        self.velocity = Vector2(0.0, 0.0)
        self.facing   = Vector2(1.0, 0.0)  # initial facing: east
        self.speed    = 4.0

    def update(self, input, dt):
        input_dir = read_input(input)        # raw, possibly diagonal
        if input_dir.magnitude() > 0:
            input_dir = input_dir.normalized()
        self.velocity = input_dir * self.speed
        self.position = self.position + dt * self.velocity
```


This is where Chapter 1 left us. The knight walks at constant speed; the diagonal-speed bug is fixed via normalization. But the knight has no facing direction yet (we initialized `facing` but haven't used it), no wall collision, and no relationship to enemies. We add all three in this chapter.


## 5.2 Step one: facing direction


A simple approach: the knight's facing direction is the same as the velocity direction whenever the knight is moving. When the knight is not moving, the facing direction stays at whatever it last was.


```
def update_facing(self, dt):
    if self.velocity.magnitude() > 0.1:  # a small dead zone to avoid jitter
        self.facing = self.velocity.normalized()
    # else: keep the existing self.facing unchanged
```


The dead zone of `0.1` is there because very small input vectors (e.g., from analog stick drift, or from a fading-out velocity due to friction we'll add later) shouldn't cause the facing to twitch. In practice, the dead zone is `~0.1` to `~0.5` depending on whether you're using digital input (keyboard) or analog (gamepad).


This works for one class of games — top-down shooters where the character faces the direction of last movement — but it has a problem: the knight can't, for instance, walk left while continuing to face right. Many games (Zelda-likes, twin-stick shooters) decouple facing from movement, with facing controlled by a separate input (mouse aim, right stick). The decoupled version:


```
def update_facing_from_mouse(self, mouse_world_position):
    to_mouse = mouse_world_position - self.position
    if to_mouse.magnitude() > 0.1:
        self.facing = to_mouse.normalized()
```


Same math (normalize the difference; ignore tiny inputs), different source. For the dungeon crawler in this chapter, we'll use the velocity-derived facing — it's the simpler case and we can swap to mouse-aim later.


## 5.3 Step two: wall geometry


We need to represent walls. The simplest representation for a 2D dungeon is a list of **line segments**, each defined by two endpoints $\mathbf{a}$

```
class Wall:
    def __init__(self, a, b, normal):
        self.a = a
        self.b = b
        self.normal = normal.normalized()  # ensure unit-length
```


For a rectangular room, this means four walls (north, south, east, west), each with the appropriate inward-pointing normal. For example, a room with corners at $(-10, -10)$

```
walls = [
    Wall(Vector2(-10, -10), Vector2( 10, -10), Vector2(0,  1)),  # south wall, normal up
    Wall(Vector2( 10, -10), Vector2( 10,  10), Vector2(-1, 0)),  # east wall, normal left
    Wall(Vector2( 10,  10), Vector2(-10,  10), Vector2(0, -1)),  # north wall, normal down
    Wall(Vector2(-10,  10), Vector2(-10, -10), Vector2(1,  0)),  # west wall, normal right
]
```


The normals point *into* the room (the playable space), which is the "outward" direction from the wall's perspective (the wall's surface that faces the player).


A more sophisticated representation would handle convex polygons (the room is a polygon, and we test against polygon edges with consistent winding) or tile-based dungeons (the room is built from square tiles, and we test against the boundaries between solid and empty tiles). For Chapter 5's purposes, a list of line segments is sufficient.


## 5.4 Step three: detecting "in contact with a wall"


For the simplest collision response — and this is the one we'll do here — we use a circular knight (radius $r$
The closest-point-on-segment function uses Chapter 4's projection:


```
def closest_point_on_segment(p, a, b):
    """Closest point on segment a->b to point p."""
    ab = b - a
    ab_length_sq = dot(ab, ab)
    if ab_length_sq &#x3C; 1e-9:
        return a  # degenerate segment
    t = dot(p - a, ab) / ab_length_sq  # parametric position along ab
    t = max(0.0, min(1.0, t))           # clamp to [0, 1] to stay on segment
    return a + t * ab
```


The variable `t` is the parametric position along the segment (0 at `a`, 1 at `b`); the formula `dot(p - a, ab) / ab_length_sq` is the projection of `p - a` onto `ab`, expressed as a fraction of `ab`'s length. Clamping `t` to `[0, 1]` means: if the projection would land before the start or past the end of the segment, the closest point is the start or end itself, not the projection.


Contact test:


```
def in_contact(knight, wall):
    closest = closest_point_on_segment(knight.position, wall.a, wall.b)
    distance_vec = knight.position - closest
    return distance_vec.magnitude() &#x3C; knight.radius
```


(In a hot loop you'd compare `distance_vec.sqrMagnitude &#x3C; knight.radius ** 2` to skip the square root, as we noted in Chapter 1.)


## 5.5 Step four: wall-sliding response


For each wall in contact, apply Chapter 4's rejection:


```
def resolve_wall_collisions(knight, walls, dt):
    # First, integrate velocity into a tentative new position
    new_position = knight.position + dt * knight.velocity

    # Check each wall for contact at the new position
    for wall in walls:
        closest = closest_point_on_segment(new_position, wall.a, wall.b)
        distance_vec = new_position - closest
        distance = distance_vec.magnitude()

        if distance &#x3C; knight.radius:
            # Penetration: push out along the wall normal
            penetration = knight.radius - distance
            new_position = new_position + penetration * wall.normal

            # And cancel the velocity component heading into the wall
            v_into_wall = dot(knight.velocity, wall.normal)
            if v_into_wall &#x3C; 0:
                knight.velocity = knight.velocity - v_into_wall * wall.normal

    knight.position = new_position
```


This is the collision response chain from Chapter 4 §4.6: move tentatively, detect overlap, push out, cancel inward velocity. The push-out step uses the wall normal (the direction the knight needs to move to un-penetrate the wall); the velocity-cancel step uses Chapter 4's rejection formula.


Note that the loop iterates over walls in order. If the knight is contacting two walls (in a corner), the second iteration uses the velocity already partially modified by the first. As discussed in Chapter 4 §4.7, this is the iterative-projection approach and converges for non-acute corners. For the dungeon crawler, two iterations of the outer loop usually handles even acute corners well enough; a production game would either add explicit corner-handling or use a proper constraint solver.


## 5.6 Step five: enemy vision cones


An enemy at position $\mathbf{p}_e$
Chapter 2's vision-cone snippet, applied:


```
class Enemy:
    def __init__(self, position, facing, sight_radius, fov_half_angle_rad):
        self.position = position
        self.facing = facing.normalized()
        self.sight_radius = sight_radius
        self.cos_fov_half = cos(fov_half_angle_rad)  # pre-computed

    def can_see(self, target_position):
        to_target = target_position - self.position
        dist_sq = dot(to_target, to_target)
        if dist_sq > self.sight_radius ** 2:
            return False  # too far
        # within range — check the cone
        to_target_unit = to_target / sqrt(dist_sq)  # we already have dist_sq; one sqrt only here
        return dot(self.facing, to_target_unit) >= self.cos_fov_half
```


Two checks: range (using squared distance to avoid one square root) and cone (using a pre-computed cosine). The whole function is one dot product, one squared-magnitude, one comparison, and (when within range) one square root for normalization and one final dot product. About six floating-point operations on the hot path. For 100 enemies at 60 FPS, that's 36,000 ops per second — completely free.


This handles direct line-of-sight only. A real enemy would also need to know whether walls *occlude* the knight (the enemy can't see through walls). That's a **ray cast**: trace a line from enemy to knight and check whether any wall segment intersects it. Ray casts are common in any game with line-of-sight AI; the algorithm uses the 2D pseudo-cross we learned in Chapter 3 (you check whether the ray crosses each wall edge by testing the "which side" question on both endpoints of the edge). We'll see this pattern again in collision (Chapters 14a, 17). For Chapter 5, we'll add a simple version below as part of the exercises.


## 5.7 The whole update loop


Here is the complete Chapter 5 update, combining everything:


```
def update_world(knight, enemies, walls, input, mouse_world, dt):
    # 1. Read input and compute movement velocity
    input_dir = read_input(input)
    if input_dir.magnitude() > 0:
        input_dir = input_dir.normalized()
    knight.velocity = input_dir * knight.speed

    # 2. Update facing (here: from movement direction)
    if knight.velocity.magnitude() > 0.1:
        knight.facing = knight.velocity.normalized()

    # 3. Integrate position with wall-sliding collision response
    resolve_wall_collisions(knight, walls, dt)

    # 4. For each enemy, check vision
    for enemy in enemies:
        if enemy.can_see(knight.position):
            enemy.alert(knight.position)
        else:
            enemy.search_or_patrol(dt)
```


Five steps. Each uses one or two of the vector primitives we've built. The whole game's movement and detection logic is maybe 60 lines of code. Compare this to what it would look like without vector thinking — special cases for the four cardinal directions, ad-hoc collision response per wall type, ad-hoc vision logic using `if-else` over angle quadrants. The unified vector approach is shorter, more general, and easier to debug.


### Common Misconception


After building all this, students sometimes think the dot product is for "alignment," the cross product is for "perpendicularity," and projection is for "sliding" — three separate tools for three separate jobs. But notice how the wall-sliding code at §5.5 uses the dot product (`dot(velocity, wall_normal)`) and the closest-point function uses projection (which is the dot product in disguise). The vision-cone code uses the dot product (`dot(facing, to_target_unit)`). The 2D pseudo-cross (Chapter 3) shows up when we add ray casting.


The reality is: **dot product is the workhorse**. Almost every "this with respect to that" question in a game's geometry is a dot product. The cross product is rarer; you need it for normals, for torque, and for the 2D pseudo-cross's orientation queries. Projection is dot product plus a multiplication. They are not three separate tools — they are a small toolkit where the dot product is the screwdriver and everything else is a specialized variant.


## 5.8 What we've left out (preview of later chapters)


The dungeon crawler at the end of Chapter 5 walks, slides, faces, and is detectable. It is **not yet**:


- **A multi-room dungeon** — we have one room. Chapter 20 (navigation meshes) and Chapter 16 (spatial partitioning) will scale to dungeons with hundreds of rooms.
- **3D-rendered** — we're still top-down. Chapter 9b introduces projection (the camera/screen kind, not the Chapter 4 kind) and the dungeon crawler upgrades to 3D rendering.
- **Physics-simulating** — there's no gravity, no jumping, no projectile motion. Chapters 23a-23b cover the integrator math that makes that work.
- **AI-pathing** — the enemy in this chapter only checks line-of-sight. It doesn't actually move toward the knight along a path that avoids walls. Chapters 18-20 handle pathfinding.
- **Multiplayer** — there's one knight on one machine. Chapters 25-27b handle networking.


Each of these layers will build on the vector primitives from Chapters 1-4 *plus* one or more new mathematical idea. The dot product will still appear. Projection will still appear. The cross product will still appear. You are not done with the vector worldview; you'll use it for the rest of the book.


## 5.9 Boxed vs Built


The whole update loop in §5.7 could be replaced by an engine's built-in character-controller component:


- **Unity's CharacterController.Move(motion)** — handles the integrate-and-collide step internally.
- **Unreal's CharacterMovementComponent::AddMovementInput(direction, scale)** — does similarly, with extra physics integration for jumping/falling.
- **Godot's CharacterBody2D::move_and_slide()** — explicitly the wall-sliding pattern we wrote by hand, productionized.


All three are "Boxed" versions of what we just built by hand. They are more featured (jumping, gravity, slope handling, stair-stepping) and more robust (better corner-handling, stable on moving platforms, edge cases for tiny time deltas). For most games, you should use these built-in components rather than rolling your own.


The point of writing it by hand for one chapter is to know what's inside the box. When the built-in controller does something weird — a character that gets stuck on inside corners, a character that vibrates on slopes, a character that "pops" up onto ledges — you can now diagnose what part of the projection-and-collision chain is misbehaving and either fix the engine's settings or write a custom controller that does what you want.


### When This Goes Wrong


1. **"The knight clips through walls when moving fast."** The tentative position is moving the knight all the way through the wall in one frame. Either reduce `speed`, increase the frame rate (`dt` smaller), or use continuous collision detection (Chapter 17). For the dungeon-crawler scale at Chapter 5, the simple discrete check is fine.


2. **"The knight gets stuck in corners."** Iterative projection isn't converging in one pass. Wrap the wall-loop in `for _ in range(3):` to iterate. Or detect that two contact normals are at an acute angle and apply the projection along the "wedge" direction (the direction that's perpendicular to neither normal but in the corner between them).


3. **"The enemy sees the knight through walls."** You forgot to ray-cast against walls. Add the ray test: for each wall, check whether the line segment from enemy to knight crosses the wall segment; if any crosses, the enemy can't see the knight.


4. **"The knight's facing jitters when standing still."** Your dead-zone is too small. Increase the threshold (`0.1` → `0.5`) or freeze the facing entirely when input is zero.


5. **"The knight's facing changes faster than the knight himself rotates."** You're snapping the facing instead of interpolating. For a smooth-rotation character, interpolate `facing` toward the new target direction with `slerp` (Chapter 11b) or a 2D angular interpolation. For Chapter 5 we'll accept the snapping.


## What Engines Do With This (Godot first)


**Godot 4** has the most "vector-shaped" character controller of the three. `CharacterBody2D` exposes `velocity` as a `Vector2` and `move_and_slide()` as the method that integrates velocity, detects collisions, and applies wall-sliding. The wall-sliding behavior — projection out of each contact normal, iterated to handle multiple contacts — is implemented in C++ inside the engine, but the API matches our hand-written version almost exactly. `get_slide_collision(i)` returns each collision's normal and contact info, useful for custom response on top of the default sliding.


For vision cones, Godot has `Area2D` (a trigger volume you can configure as a polygon — useful for "the enemy sees anything inside this polygon"), and for line-of-sight, `PhysicsDirectSpaceState2D.intersect_ray()` does the wall-ray-cast.


**Unity** uses `CharacterController` (a built-in component, mostly 3D-oriented but works in 2D-by-convention scenes) or hand-rolled `Rigidbody2D` movement. The `CharacterController.Move(motion)` method does the integrate-and-collide-and-slide step. For 2D specifically, most Unity games use a `Rigidbody2D` + a `CircleCollider2D` and rely on Unity's 2D physics for the wall-collision; the slide-along-wall behavior happens automatically when the friction is set appropriately. `Physics2D.Raycast(...)` handles line-of-sight queries.


**Unreal** uses `CharacterMovementComponent` for player movement, which is a thoroughly battle-tested implementation of integrate-and-collide for both ground and air movement, with built-in support for slopes, stairs, jumping, swimming, and flying. For top-down games, the Top Down template is the starting point. Line-of-sight is `UWorld::LineTraceSingleByChannel(...)`. Unreal's approach is the most "engine handles it" of the three; you typically configure parameters on the movement component rather than writing the math by hand.


In all three engines, the math we wrote in §5.5 is what's running inside the engine's character-controller box. The engine packaging adds production polish — handling of moving platforms, soft-clipping into ledges, stair-step-up logic — but the core is the projection-based wall-sliding we just built.


## 5.X Exercises


### Concept Check


**Q1.** Write the formula for the closest point on the line segment from $\mathbf{a}$

Hint
The line through $\mathbf{a}$

**Answer:** Form $\mathbf{ab} = \mathbf{b} - \mathbf{a}$
$\mathbf{a} + \left( \frac{(\mathbf{p} - \mathbf{a}) \cdot \mathbf{ab}}{\mathbf{ab} \cdot \mathbf{ab}} \right) \mathbf{ab}$.

---

# Chapter 6: Linear Transformations as Matrices — Rotation, Scale, Shear as Functions on Space


Layer I gave us vectors and the operations on them. We can add them, scale them, dot-product them, cross-product them, project them. What we cannot yet do is **transform** them as a unified operation; for instance, rotate every vertex of a mesh by 30°, or scale every position by a factor of 2, or shear an object so it leans. We could write componentwise code for each (a rotation by 30° has its own pair of formulas for the new $x$
The fix is to express each transform as a **matrix**, a small grid of numbers that represents a function from vectors to vectors. The composition of two transforms is then the **product** of the two matrices, which is itself another matrix. The engine can collapse a chain of transforms into one matrix at setup time and apply that single matrix to every vertex at render time. This is what GPUs do, billions of times per second, for every model in every game.


This chapter introduces the matrix as a function, three canonical examples (rotation, scale, shear), and the multiplication that composes them. By the end you will read a 3x3 matrix and know what it does to space.


## 6.1 A matrix is a function on vectors


A matrix has rows and columns. We'll mostly work with **square** matrices — 2x2 for 2D transforms, 3x3 for 3D transforms (and 4x4 in Chapter 7 for the homogeneous trick). A 2x2 matrix has the shape


$M = \begin{pmatrix} a &#x26; b \\ c &#x26; d \end{pmatrix}$xyz

---

# Chapter 7: Affine Transformations and the Homogeneous-Coordinate Trick — Why 3D Math Uses 4x4 Matrices


Chapter 6 introduced 3x3 matrices for 3D linear transformations. They handle rotations, scales, and shears beautifully. But they cannot handle **translation** — moving every point of a model by a constant displacement, the most basic operation you do every frame when you reposition a character.


The reason is a deep one about linear functions. A linear function $f$
The fix is a clever trick: embed 3D space into 4D by adding a coordinate called $w$
This trick has a name — **homogeneous coordinates** — and an entire branch of mathematics (projective geometry) built around it. We don't need the deep theory; we need the practical consequence: every transform in 3D graphics is a 4x4 matrix that combines rotation, scale, shear, and translation into one object. That's why your engine's `Matrix4x4` type is 4x4 and not 3x3.


## 7.1 Why translation isn't linear


A linear function $f: V \to V$


Together these imply $f(\mathbf{0}) = \mathbf{0}$
Translation by a fixed vector $\mathbf{t}$
This isn't a quirk; it's the precise mathematical reason why pure 3x3 matrices can rotate and scale points but cannot translate them. Every 3x3 matrix $M$
The combined class of transforms that includes translations is called **affine transformations**: an affine transformation is a linear transformation plus a translation. $A(\mathbf{v}) = M \mathbf{v} + \mathbf{t}$
The bad news: affine transformations are not linear, so we can't just throw them into a 3x3 matrix.


The good news: there's a workaround.


## 7.2 The homogeneous embedding


Take a 3D point $\mathbf{p} = (p_x, p_y, p_z)$
$\mathbf{p}_h = \begin{pmatrix} p_x \\ p_y \\ p_z \\ 1 \end{pmatrix}$

---

# Chapter 8: Composition and the Order-Matters Principle


The end of Chapter 6 noted that matrix multiplication is not commutative: $M_1 M_2 \neq M_2 M_1$
The good news is that the rule is simple to state, and once you've internalized why each transform is applied in a particular frame of reference, the answer is unambiguous. The bad news is that beginners almost never get the order right on the first try, because the "natural-language" ordering ("translate, then rotate") tends to feel like $T R$
## 8.1 Two concrete demonstrations of order


**Demonstration 1**: translate by $(5, 0)$
Translate-then-rotate ($R T$


Final position: $(0, 5)$
Rotate-then-translate ($T R$


Final position: $(5, 0)$
These are different geometric operations:


**Demonstration 2**: scale by $(2, 1)$
Scale-then-rotate: The square stretches to width 2 (a rectangle), then rotates 90° CCW. The stretched dimension (originally horizontal) is now vertical. Final shape: a vertical rectangle, tall and thin.


Rotate-then-scale: The square rotates 90° (it's still a square, just rotated), then stretches horizontally by factor 2. The stretched dimension is the world's horizontal axis, which doesn't care what was rotated. Final shape: a horizontal rectangle, wide and short.


The two results are 90° rotations of each other but they're different orientations. Order matters in a way that has direct visual consequences.


## 8.2 The intuition: each matrix operates in the frame of reference defined by what's to its right


Here's the conceptual key that makes order-of-operations make sense.


In column-vector convention, when you write $M_2 M_1 \mathbf{v}$
So both matrices act in the *world's* coordinate frame, but they act on sequentially modified versions of the input. The order changes "what's been done to the point already" before each operation.


There's a dual intuition that some people find easier (and that's the convention some engines and some textbooks adopt): read the composition **left-to-right** with each successive matrix acting in the **local** coordinate frame established by the previous matrices. In this reading, $M_2 M_1$
The two intuitions give the same answer (it's the same algebra) but they think about it differently. The right-to-left "operations on world points" reading is more direct for animation and physics; the left-to-right "successive local frames" reading is more direct for skeletal hierarchies (parent-to-child chains).


For the rest of this chapter we'll use the right-to-left reading.


## 8.3 The standard TRS composition


The conventional way to build an object's world transform from its position, rotation, and scale is


$M = T \cdot R \cdot S$

---

# Chapter 9a: Coordinate Spaces and the Model-View-World Stack


A 3D scene rendered to a 2D screen passes through a sequence of coordinate spaces. The model designer authors a sword with its vertices in **model space** (centered around the sword's origin, axis-aligned, unit-scale). The game places that sword in the player's hand, so it lives in **world space** (rotated to face wherever the player is facing, translated to the world position of the player's hand). The camera looks at the scene from some position and angle, so the sword's vertices need to be re-expressed in **view space** (the camera's frame). Then in Chapter 9b, view-space vertices get projected onto the screen.


Each transition between spaces is a matrix multiplication. The full chain — model space to world space to view space, then projection in 9b — is the **MVP pipeline** (Model-View-Projection), the standard rendering architecture used by every GPU and every 3D engine. This chapter walks through model and view spaces and shows the Russian-doll structure of nested transforms; Chapter 9b adds projection to complete the pipeline.


## 9a.1 Why multiple coordinate spaces?


You could, in principle, write everything in one global coordinate system — every vertex of every model, every light, every camera, expressed in one universal frame. Many physics simulations do this. So why does graphics use multiple spaces?


**Authoring**: when a 3D artist sculpts a model, the natural frame is one where the model is at the origin, oriented "naturally" (e.g., the character standing upright at the world origin), and at unit scale. Asking the artist to think about "where in the world will this model eventually live?" would couple the asset to specific scene placements and make the model un-reusable.


**Animation**: a character's bones are typically defined in the bone's local space ("rotate the elbow 30 degrees about its local pivot"). Composing the bone hierarchy means each bone's local rotation is multiplied with its parent's transform — the same parent-child math from Chapter 8.


**Rendering performance**: applying one large matrix per vertex is faster than applying several small matrices in sequence. The engine pre-multiplies model-to-world and world-to-view and view-to-clip into one MVP matrix per object per frame, and the GPU uses that single matrix on every vertex.


**Cognitive clarity**: it's easier to think "this light is 5 units to the right of the camera" (in view space) than "this light is at world position (12.7, 4.3, 8.9)." Many rendering effects (shadow maps, post-processing, screen-space ambient occlusion) are naturally expressed in view space or screen space.


The multi-space architecture is the standard organizing structure of every 3D rendering pipeline. You should know it cold.


## 9a.2 Model space (object space, local space)


**Model space** is the coordinate system in which a mesh's vertices are originally authored. By convention:


- The model's origin is at some logically central point — usually the base (between the feet, for a humanoid) or the pivot point.
- The model's orientation is "neutral" — typically facing along one specific axis ($+z$
The scale is "unit" — the model is built to its intended real-world size in unit terms (e.g., a 2-meter character is 2 units tall in model space).


A typical vertex of a sword model in model space might be $(0, 0, 0)$
Model space is the artist's frame. The engine sees it as "input mesh data."


## 9a.3 World space (global space)


**World space** is the universal frame of the game world. The world's origin is some arbitrary point you chose at engine setup; world coordinates are positions in meters (or whatever your unit is) measured from that origin.


Each object's **model-to-world matrix** $M_{\text{world}}$
$M_{\text{world}} = T_{\text{world\_pos}} \cdot R_{\text{world\_rot}} \cdot S_{\text{world\_scale}}$9.96

---

# Chapter 9b: The Projection Stage — How 3D Camera Coordinates Become 2D Screen Pixels


We have followed a vertex from model space through world space to view space (Chapter 9a). At this point the vertex sits in the camera's local frame: $+x$
This is also the moment the dungeon crawler stops being a 2D top-down game and becomes 3D-rendered. We made that transition explicit in the syllabus: pure top-down 2D doesn't really exercise projection math (you can render it with a trivial orthographic projection that essentially throws away $z$
Two flavors of projection matter for games:


- **Perspective projection**: distant objects appear smaller, like real-world camera lenses. The default for first-person, third-person, most 3D games.
- **Orthographic projection**: no foreshortening — distant and near objects appear the same size, like an architectural blueprint. Used for 2D-styled games, isometric games, certain UI overlays, and the dungeon-crawler's top-down "minimap" view.


This chapter derives both, with the perspective case requiring the most attention because of the (4D-into-3D) perspective divide we previewed in Chapter 7.


## 9b.1 The view frustum


The camera "sees" a region of space called the **view frustum**:


- For perspective: a truncated pyramid whose apex is at the camera, expanding outward. Defined by **field of view (FOV)** (vertical or horizontal angle of the pyramid), **aspect ratio** (width / height of the screen), **near plane** distance (closest visible $z$
- For orthographic: a rectangular box. Defined by left, right, bottom, top, near, far. Objects inside the box are visible.


Projection takes view-space coordinates (3D, inside the frustum) and maps them to **clip space** — a normalized cubic region from $[-1, 1]$
## 9b.2 Orthographic projection (the easy case)


Orthographic projection is a simple linear remap. View-space coordinates $(x, y, z)$
The matrix (OpenGL convention, mapping view-space $-z$
$P_{\text{ortho}} = \begin{pmatrix} \frac{2}{r - l} &#x26; 0 &#x26; 0 &#x26; -\frac{r + l}{r - l} \\ 0 &#x26; \frac{2}{t - b} &#x26; 0 &#x26; -\frac{t + b}{t - b} \\ 0 &#x26; 0 &#x26; -\frac{2}{f - n} &#x26; -\frac{f + n}{f - n} \\ 0 &#x26; 0 &#x26; 0 &#x26; 1 \end{pmatrix}$

---

# Chapter 10: Euler Angles and the Singularity Problem


Suppose you want to specify "the player is facing 30 degrees east of north and looking 20 degrees upward, with no head-tilt." This decomposes the player's orientation into three numbers: a yaw (heading), a pitch (up/down look angle), and a roll (head tilt). These three numbers are **Euler angles** — the most intuitive way to parameterize a 3D rotation, and the one beginners always reach for first.


Euler angles have one fatal flaw: at certain configurations they lose a degree of freedom. The character ends up facing straight up; suddenly yaw and roll become indistinguishable, and the parameterization breaks down. This is **gimbal lock**, and it isn't a quirk of the parameterization — it's a topological fact about the 3D rotation group that *any* three-parameter representation must suffer from. The fix requires using four parameters with a constraint (quaternions, Chapter 11) or nine parameters with six constraints (rotation matrices).


This chapter develops Euler angles, demonstrates gimbal lock concretely, and explains the topological reason behind it. The takeaway is not "don't use Euler angles" — they're perfectly fine for many applications. The takeaway is "know where they break, and use a better representation when you're near that boundary."


## 10.1 Three angles, three axes


The rotation matrices from Chapter 6 §6.2 are about specific coordinate axes: $R_x(\theta)$
The most common convention in games is the Tait-Bryan **yaw-pitch-roll** convention with order $z$


The combined rotation matrix (using extrinsic, world-axis convention) is:


$R = R_y(\psi) \cdot R_x(\theta) \cdot R_z(\phi)$

---

# Chapter 11a: Quaternions as 4-Parameter Rotations on $S^3$
This chapter is the one most game programmers find scary, and the one most of them eventually find life-changing. Quaternions are how every modern game engine represents 3D rotations internally. They avoid gimbal lock (Chapter 10), interpolate smoothly along great circles, compose by multiplication, and renormalize cheaply. The cost: they are 4D objects, and the geometric intuition for "why does this 4-tuple encode a 3D rotation" is not obvious.


This chapter builds the intuition first, before any algebra. Chapter 11b then operationalizes the intuition with formulas you can write code against. The split is deliberate: trying to swallow "here are the multiplication rules and the sandwich product" without the geometric picture is the standard recipe for quaternion-induced despair. Once you see the geometry, the algebra becomes the natural way to manipulate it.


## 11a.1 What a quaternion is


A **quaternion** is a 4-tuple of real numbers:


$q = (w, x, y, z)$,1/3

---

# Chapter 11b: Quaternion Operations in Practice — Slerp, Composition, and Conversion


Chapter 11a built the geometric picture: unit quaternions live on the 3-sphere $S^3$
By the end, the dungeon-crawler camera is fully quaternion-based: glitch-free, smooth, looking anywhere. And you'll have the toolkit for any "rotate this thing by that amount" operation in any game.


## 11b.1 Quaternion multiplication


Two unit quaternions $p$
The multiplication formula. For $p = (p_w, p_x, p_y, p_z)$
$p q = \begin{pmatrix} p_w q_w - p_x q_x - p_y q_y - p_z q_z \\ p_w q_x + p_x q_w + p_y q_z - p_z q_y \\ p_w q_y - p_x q_z + p_y q_w + p_z q_x \\ p_w q_z + p_x q_y - p_y q_x + p_z q_w \end{pmatrix}$

---

# Chapter 12: The Collision Problem — Broad Phase Plus Narrow Phase as the Universal Structure


> *Architecture chapter.* The math density here is intentionally lower than the surrounding Layer III chapters; the goal is to install the broad-phase / narrow-phase vocabulary before Chapters 13–17 fill in the algorithms. The "What Engines Do With This" section surveys all three engines without picking a lead, because the broad/narrow split is an architectural decision, not a single-API one.


The dungeon crawler's knight walks, faces a direction, and slides along walls. So far the collision detection has been simple: a knight with a single circle shape against a handful of wall segments in a single room. As the game scales to a dungeon with hundreds of rooms, thousands of enemies, and dozens of simultaneously-active projectiles, the collision problem becomes the dominant cost of every frame. This chapter introduces the universal architecture for taming that cost: broad phase plus narrow phase.


The pattern shows up in every collision system, from physics middleware (Bullet, PhysX, Havok, Chaos) to engine-specific code (Unity 2D, Godot Physics, Unreal Chaos). Once you understand the broad/narrow split, the next five chapters (13-17) fit naturally into the architecture: AABB tests and bounding spheres (Chapter 13) are broad-phase primitives; SAT (Chapter 14a-b) and GJK (Chapter 15) are narrow-phase algorithms; spatial partitioning (Chapter 16) is the broad-phase data structure that turns $O(N^2)$
## 12.1 The all-pairs problem


Naively: with $N$
But: in any given frame, the vast majority of object pairs are nowhere near each other. The player at (5, 0, 5) is not in contact with the enemy at (500, 0, 500). The cost of running a precise overlap test on a pair that's hundreds of units apart is wasted — the answer is obviously "no overlap."


The fix is to insert a cheap pre-filter that eliminates obviously-non-overlapping pairs before the expensive precise test. That's the broad phase. The pairs that survive broad phase get run through the narrow phase, which gives precise overlap answers. The narrow phase still costs the same per pair, but the number of pairs reaching narrow phase has been reduced from $N^2/2$
## 12.2 The two-phase architecture


**Broad phase**:


- Input: a list of $N$
Output: a list of "potentially overlapping" pairs.
- Goal: be **fast** and **conservative** (no false negatives — every actually-overlapping pair must be in the output, even if some false positives slip through).
- Common implementations: AABB sweep-and-prune, uniform grid, quadtree/octree, bounding volume hierarchy (BVH). These are Chapter 16's content.


**Narrow phase**:


- Input: a "potentially overlapping" pair.
- Output: precise overlap info — yes/no, plus (when yes) the overlap details (penetration depth, contact normal, contact points).
- Goal: be **precise** and **complete** (no false positives or false negatives at this stage).
- Common implementations: AABB-vs-AABB (when AABBs are the actual shape), Sphere-vs-Sphere, SAT for convex polygons (Chapter 14a-b), GJK for convex shapes (Chapter 15), specialized algorithms for spheres-vs-planes, etc.


The split has a deep structural reason: the broad phase is about pruning the search space (no expensive computation per pair, but lots of pairs), while the narrow phase is about precise geometric calculation (expensive per pair, but few pairs). Different algorithms shine in each role.


## 12.3 Conservativeness — why broad phase must over-report


A broad phase that misses any actually-overlapping pair is broken. The narrow phase doesn't get a second chance; if broad phase says "these two aren't close," the precise check is never run, and the collision is silently missed.


So broad phase is **conservative**: it reports a superset of actually-overlapping pairs. The bounding volumes used (AABBs, spheres) must fully contain their objects, so that "AABBs don't overlap" implies "objects don't overlap." The contrapositive: "objects overlap" implies "AABBs overlap." That gives the conservativeness.


The trade-off: tighter bounding volumes (closer to the actual shape) produce fewer false positives but cost more to compute and check. AABBs are very loose for elongated diagonal objects (a sword aligned at 45° has an AABB twice the area of its actual bounding region) but cheap to test. Bounding spheres are tighter for round objects but looser for boxy ones. Each engine picks its bounding volume to match the typical content.


OBBs (oriented bounding boxes) are tighter than AABBs but more expensive (requires rotation comparison). For broad-phase use, AABBs are the standard choice — the slight looseness is a tolerable price for the speed.


## 12.4 The cost analysis


Suppose:


Total cost per frame: $B(N) + P \cdot C$
Without broad phase: total cost is $\binom{N}{2} \cdot C = O(N^2 \cdot C)$
With broad phase: total cost is $O(N \log N) + O(N) \cdot C = O(N (\log N + C))$
For $N = 1000$


The broad-phase pre-filter is the difference between unplayable and 60 FPS. It is not optional in any game with more than a few dozen interactive objects.


## 12.5 The dungeon crawler's collision needs


Let's enumerate what the dungeon crawler will need by end of Layer III:


- **Player vs walls**: the player moves and must not pass through walls. Narrow phase: knight (capsule) vs wall (AABB or polygon). Frequency: every frame, for every wall near the player.
- **Enemies vs walls**: similar, for each enemy.
- **Enemies vs player**: when an enemy gets close enough, it attacks. Narrow phase: enemy hitbox vs player hitbox. Frequency: every frame.
- **Projectiles vs walls**: arrows, fireballs. Narrow phase: projectile (point or small AABB) vs wall. Frequency: per projectile per frame; with continuous collision detection (Chapter 17) for fast projectiles.
- **Projectiles vs enemies**: damage application. Narrow phase: projectile vs enemy hitbox.
- **Pickup areas (loot, doors)**: trigger volumes the player walks into. Narrow phase: player vs AABB.


If we have 1 player, 50 enemies, 100 walls, 200 projectiles in the worst case, that's 351 objects. Naive: $\binom{351}{2} \approx 60,000$
## 12.6 Pre-filtering by physics layer


Most engines provide a **collision matrix** or **physics layers** mechanism that pre-filters object pairs even before broad phase. The idea: tag objects with a "layer" (e.g., "player," "enemy," "wall," "projectile," "trigger"), and configure which layers should be checked against which.


For instance: projectiles fired by enemies should hit the player but not other enemies. Projectiles fired by the player should hit enemies but not the player. Pickup-trigger volumes should overlap only with the player. The collision matrix expresses these rules.


The pre-filter happens before broad phase and reduces the broad-phase input by ignoring pairs whose layers don't interact. For a typical game, this filtering eliminates 50-80% of pairs that would otherwise be considered. The combined "layer filter + broad phase + narrow phase" pipeline is the standard architecture.


## 12.7 What's collision detection vs collision response


This chapter (and Chapters 13-15) cover **collision detection**: determining whether and where objects overlap. The next step is **collision response**: what to do about the overlap (cancel velocity, apply impulse, trigger gameplay effect).


We touched on response in Chapter 4 (wall sliding via projection) and Chapter 5 (the response chain). Layer III chapters mostly assume that once you have the contact info (position, normal, penetration depth), the response math from Chapter 4 handles the rest. For more complex multi-body physics (rigid body simulation, stacks of objects), response becomes its own deep topic — beyond the scope of this book but well-covered in physics-engine references.


The split: detection produces "yes, they overlap, here's where"; response decides "now what happens." This chapter is about the detection half.


## 12.8 Boxed vs Built


Every game engine ships with a collision system implementing exactly this two-phase architecture:


- **Unity**: Physics (3D) and Physics2D have broad-phase systems (sweep-and-prune for 3D, dynamic AABB tree for 2D) and narrow-phase systems (specialized convex-shape collision routines). Layers and the collision matrix are configured via Project Settings > Physics.
- **Unreal**: Chaos physics (and the legacy PhysX option) provides broad-phase (BVH for static geometry, dynamic structures for moving) and narrow-phase (convex hull + various shape primitives). Collision channels are the Unreal term for layers.
- **Godot 4**: Built-in physics has broad-phase BVH and narrow-phase shape-vs-shape routines. Collision layers and masks (32-bit bitmasks) configure interaction.


What's "Built" is the architecture: you give the engine shape data (a `Collider` component); the engine maintains the broad-phase structure as objects move; each frame, the broad phase produces candidate pairs; the narrow phase computes contact info; the response system applies forces or triggers events. You see the result as `OnCollisionEnter` callbacks or `Physics.Raycast` results, but the engine's collision system is the broad/narrow architecture under the hood.


For custom collision (e.g., a special weapon's hit area), you typically use the engine's `Physics.OverlapBox` or similar query function, which does broad-phase + narrow-phase internally. You almost never write a broad-phase data structure by hand unless you're building a physics engine or a very specialized game (an RTS with 10,000+ units, a particle system with 100,000+ particles).


### Common Misconception


**"I'll just check every pair; my game is small."** Even for small games, this attitude doesn't scale. Adding a few enemy types or some explosive particles can quintuple the object count overnight; with naive collision, you discover the $N^2$
**"Broad phase is just an optimization; the narrow phase is the 'real' collision check."** No — broad phase is a *required* component of any production collision system. It's not a "make it faster" knob; it's the difference between "works" and "doesn't work."


**"My objects are all moving so broad phase has to rebuild every frame."** Broad-phase structures are designed to update incrementally as objects move, not rebuild from scratch. Sweep-and-prune sorts on AABB endpoints; incremental sort costs $O(N)$
### When This Goes Wrong


1. **"My game stutters with many objects."** Likely $O(N^2)$
2. **"Projectiles pass through fast-moving enemies."** Tunneling — the projectile moves more than its width per frame, missing the enemy. Solution: enable continuous collision detection (CCD) on the projectile, Chapter 17.


3. **"Two objects don't collide even though they touch on screen."** Either their collision shapes don't match their visuals (a too-small collider), or they're on layers that don't interact (collision matrix issue), or they're moving fast and broad phase missed them. Check each in order.


4. **"My collision callbacks fire too often."** You might have many small overlapping objects, each generating per-contact events. Most engines provide "trigger" colliders that fire once on overlap-begin and once on overlap-end (instead of every frame), useful for pickup-triggers and area-of-effect.


## What Engines Do With This


**Unreal**: collision is configured per-component. Each `PrimitiveComponent` (StaticMesh, SkeletalMesh, custom shapes) has a Collision section in its properties: Enable Collision, Collision Presets, Collision Channels (~32 game-specific channels), and the response (Block / Overlap / Ignore) per channel. The broad phase is a BVH; the narrow phase is shape-vs-shape with specialized routines for primitives (boxes, spheres, capsules) and a general convex-hull algorithm for arbitrary meshes. Querying is done via `LineTrace`, `SweepSingle`, `OverlapMulti` and friends.


**Godot 4**: collision is configured per-shape (`CollisionShape3D` nodes attached to `PhysicsBody3D` parents). Layers and masks are 32-bit bitmasks: object's layer says "I'm on these layers," object's mask says "I check against these layers." The broad phase is a BVH; the narrow phase is specialized per-shape-type. Querying via `PhysicsDirectSpaceState3D.intersect_ray`, `intersect_shape`, etc.


**Unity**: 3D collision via `Collider` components. Layers (32) and the Physics Settings > Layer Collision Matrix configure interactions. Broad phase is dynamic AABB tree; narrow phase is specialized per-shape. Querying via `Physics.Raycast`, `Physics.OverlapBox`, etc. For 2D, the parallel Physics2D system with `Collider2D` and `LayerMask` works similarly.


In all three, you almost never see the broad/narrow split as a developer — it's an engine internal. But knowing the architecture lets you reason about performance ("why is my game slowing down when I spawn 1000 projectiles?" — broad-phase update cost; consider pooling projectiles or simplifying their colliders).


## 12.X Exercises


### Concept Check


**Q1.** Why must the broad phase be "conservative" — over-reporting potentially-overlapping pairs rather than missing some?


Hint
The narrow phase only runs on pairs that survived broad phase. What happens if an actually-overlapping pair is missed?


**Answer:** If broad phase misses an actually-overlapping pair, the narrow phase never runs on it, and the collision is silently missed. The bug is invisible to the rendering system (it just sees objects passing through each other) and hard to diagnose. Broad phase must therefore report a *superset* of actually-overlapping pairs — it's allowed to include false positives (extra pairs that turn out not to overlap, weeded out by narrow phase) but never false negatives.


The bounding volumes used (AABBs, spheres) must fully contain their objects, so that AABB-vs-AABB "no overlap" implies object "no overlap." That's the conservativeness property.


**Q2.** Compute the broad-phase efficiency for a scene with 100 dynamic objects, where broad phase reduces the candidate pair count from $\binom{100}{2} = 4950$

Hint
$(4950 - 200) / 4950 \times 100\%$

**Answer:** $4750 / 4950 \approx 96\%$
**Q3.** What are physics layers (or collision channels), and why do engines provide them as a pre-broad-phase filter?


Hint
Some collision pairs are *never* gameplay-relevant.


**Answer:** Physics layers (Unity), collision channels (Unreal), and collision masks (Godot) are designer-configurable tags on objects that tell the engine which pairs of layers should be checked against each other. For example: enemy projectiles should hit the player but not other enemies; pickup triggers should overlap only with the player; environmental hazards should affect both player and enemies.


The layer matrix is pre-broad-phase: before the broad-phase data structure even considers whether two objects are spatially close, it filters out pairs whose layers don't interact. This eliminates a large fraction (often 50-80%) of pair candidates with essentially zero cost. The remaining pairs go into the broad-phase structure, which spatially filters further, and only the survivors reach narrow phase.


The cumulative pipeline (layer filter → broad phase → narrow phase) is what makes complex collision possible in modern games. Without layers, projectiles would be checked against other projectiles, triggers against triggers, walls against walls — all wasted work.


### Application Problems


**Q1.** A dungeon scene has the following objects:


- 1 player
- 30 enemies
- 50 walls (static)
- 100 projectiles (in flight)
- 5 pickup triggers (static)


Total: 186 objects. Compute the naive collision cost (all pairs) vs the cost after layer filtering, where the layers interact as follows:


- Player can collide with walls, enemies, projectiles (if enemy-fired), triggers.
- Enemies can collide with walls, the player, projectiles (if player-fired).
- Projectiles can collide with walls, and with the "opposing" team's units.
- Walls collide with everything that has physics.
- Triggers overlap only with the player.


Assume projectiles split evenly: 50 player-fired, 50 enemy-fired.


Hint
Count pair types: player-wall, player-enemy, player-enemy-projectile, etc. Sum.


**Answer:**
Naive: $\binom{186}{2} = 17,205$
After layer filtering (each pair type counted once):


Total after layer: $50 + 30 + 50 + 5 + 1,500 + 1,500 + 2,500 + 2,500 = 8,135$
Reduction: from 17,205 to 8,135, about a 53% filter.


After broad phase: the 8,135 pairs are spatially filtered down to ~100-500 actually-near pairs, depending on scene layout. The narrow phase runs on those.


Layer filtering alone halved the candidate count; broad phase further reduces by 90%+. The cumulative effect is essentially every gameplay-relevant pair, with no time wasted on irrelevant or distant pairs.


**Q2.** You have 1,000 stationary projectiles (a swarm of magic missiles) in midair, plus 1 player flying through them. The projectiles don't interact with each other. Estimate the per-frame cost of collision detection between the projectiles and the player, with and without broad phase.


Hint
Without broad phase: 1,000 narrow-phase checks. With broad phase: only the few projectiles near the player are narrow-phase checked.


**Answer:**
Without broad phase: 1,000 player-vs-projectile narrow-phase checks per frame. At, say, 1 microsecond per check, that's 1 ms per frame for this single interaction. Tolerable but already significant.


With broad phase: the broad-phase data structure (BVH or grid) quickly returns "projectiles within the player's vicinity" — perhaps 5-20 candidates. Narrow-phase checks on those: 5-20 microseconds. Plus broad-phase query cost, perhaps a few microseconds. Total: maybe 20-30 microseconds.


The savings: 30 to 50x speedup. With 5 simultaneous "swarm" effects, the savings compound — broad phase keeps the game playable; naive collision would tank the frame rate.


For projectile-vs-projectile (which we said is excluded by layer): if it were included, naive would be $\binom{1000}{2} = 500,000$
**Q3.** A pickup trigger is a small AABB volume at a fixed position. It's flagged to overlap only with the player, not with enemies, projectiles, or walls. Estimate the collision-system cost of this trigger per frame, assuming the player is far away.


Hint
Layer filter eliminates most pairs. Broad phase confirms the player isn't near the trigger.


**Answer:**


- Layer filter: only the trigger-vs-player pair is generated. All other pairs (trigger-vs-enemy, trigger-vs-wall, trigger-vs-projectile) are dropped instantly.
- Broad phase: the trigger's AABB is compared against the player's AABB; they don't overlap; the pair is dropped.
- Narrow phase: not invoked.


Total cost: one layer-filter check (essentially free, a bitmask AND) plus one AABB-AABB test (about 10 ns). Total: ~10 nanoseconds per frame for an idle trigger.


If the player approaches the trigger: broad phase detects the AABB overlap, narrow phase runs (also AABB-vs-AABB for a trigger volume), and the engine fires an `OnTriggerEnter` callback once. Per-frame cost rises slightly while the player overlaps, but most frames the trigger costs essentially nothing.


This is why triggers are cheap and can be used liberally — door triggers, pickup triggers, room-transition triggers, music-region triggers. The combination of layer filtering and broad-phase AABB tests means each trigger costs almost nothing per frame.


### Think Deeper


**Q1.** Broad phase is conservative: it over-reports. The tighter the bounding volume, the fewer false positives, but the more expensive the bounding-volume update when objects move. AABBs are cheap to compute and update but loose for elongated diagonal objects. OBBs (oriented bounding boxes) are tighter but more expensive. Where on this trade-off should broad-phase bounding volumes live?


Hint
The broad phase's job is filtering, not precision. False positives are weeded out by narrow phase.


**Discussion:** The broad phase's job is to be **fast** and conservative. False positives are OK because they get filtered out by the narrow phase, which is precise. So the broad phase should use the cheapest bounding volume that doesn't produce too many false positives in the typical workload.


For most games, AABBs are the right choice:


- Computing an AABB from a mesh is one pass through the vertices: $O(n)$
Updating an AABB when the object moves is $O(1)$
AABB-vs-AABB test is 6 comparisons per pair — cheaper than any other bounding-volume test.
- Looseness is acceptable: even a 45°-rotated long sword has an AABB twice the area of its actual shape, but the narrow phase quickly filters out the few false-positive pairs.


OBBs are tighter (especially for elongated diagonal objects) but cost more:


- Updating an OBB requires re-rotating the bounding box when the object rotates.
- OBB-vs-OBB test is more complex (a small SAT in 3D, ~30-50 operations vs AABB's 6).
- Useful for objects where the AABB looseness causes many false positives — e.g., very long thin objects (a tank's gun barrel) — and the savings in narrow-phase work outweigh the OBB's higher per-test cost.


Bounding spheres are sometimes used for round objects (spherical projectiles, character bounding volumes) because sphere-sphere tests are cheap (~10 operations) and tight for round things. They're loose for elongated things.


The pragmatic rule: use AABBs unless your scene has many elongated diagonal objects (suggesting OBBs) or many round objects (suggesting spheres). Most engines pick AABBs by default and only switch for specific object types where the savings matter.


**Q2.** Broad phase is incremental: instead of rebuilding the data structure every frame, you update it as objects move. Why is this important? What's the cost of rebuilding from scratch every frame?


Hint
$N \log N$

**Discussion:** Building a broad-phase data structure (BVH or sweep-and-prune) from $N$
Incremental updates: each moving object updates its position in the existing structure. For BVH, this is "refit" — update bounding volumes up the tree without restructuring. Cost: $O(\log N)$
For sweep-and-prune: each object's AABB endpoints have positions in sorted lists. When an object moves, its endpoints might swap positions with adjacent endpoints. Insertion-sort-style updates cost $O(1)$
The frame-to-frame coherence (most objects barely move) is what makes incremental update so effective. Games with very dynamic scenes (every object jumping around) lose this advantage and incrementally-updated structures degrade. But "most objects stationary, some moving" is the typical case, and incremental update is the architecture that exploits it.


When restructure is needed (e.g., BVH gets unbalanced after many incremental updates), engines do a periodic "rebalance" or full rebuild every few frames. Amortized cost is small.


## Chapter Summary


Collision detection in any non-trivial game is structured as a two-phase pipeline. The broad phase is a cheap pre-filter that produces a superset of potentially-overlapping pairs using simple bounding volumes (typically AABBs) and a spatial data structure (typically a BVH or sweep-and-prune system). The narrow phase is a precise per-pair test using shape-specific algorithms (Chapters 14-15).


The architecture transforms $O(N^2)$
Engines abstract the entire architecture. You attach `Collider` components, configure layers, and let the engine handle the broad/narrow split. The architectural knowledge matters for performance debugging and for understanding the trade-offs in collision shape choice (cheap AABB vs tight OBB vs round sphere).


Chapter 13 introduces the simplest narrow-phase shapes (AABB and bounding spheres). Chapter 14a-b develops the SAT algorithm for convex polygons (and polyhedra in 3D). Chapter 15 covers GJK for non-polygonal convex shapes. Chapter 16 is the broad-phase data structures themselves. Chapter 17 closes the layer with continuous collision detection for high-speed objects. Together they build out the collision-detection toolkit used by every game engine.


**Next reading**: Ericson, *Real-Time Collision Detection*, §6 — broad-phase architecture, layer filtering, and the cost-model analysis behind every modern physics engine.


---

© Socratopia — socratopia.app← PreviousChapter 11b: Quaternion Operations in Practice — Slerp, Composition, and ConversionNext →AABB and Bounding Spheres — Cheap Approximations That Catch 99% of Cases•*The broad-narrow split shows up identically in Bullet, PhysX, Havok, and Chaos — and the next chapter dives into the two cheapest bounding volumes that do most of the actual work in modern collision systems.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 13: AABB and Bounding Spheres — Cheap Approximations That Catch 99% of Cases


Chapter 12 established that broad phase is a fast pre-filter using simple bounding volumes. This chapter develops the two simplest, fastest, and most widely-used bounding volumes: axis-aligned bounding boxes (AABBs) and bounding spheres. Both are also used as narrow-phase shapes when the object's actual geometry is well-approximated by a box or a sphere (which is often the case for trigger volumes, simple props, and many character hitboxes).


Understanding AABBs and spheres at the math level means understanding 90% of the collision tests that actually run in your game. The fancier algorithms (SAT, GJK) handle the remaining 10% — complex convex shapes that don't reduce to a box or sphere.


## 13.1 AABBs: definition and representation


An **axis-aligned bounding box (AABB)** is a rectangular box whose edges are parallel to the coordinate axes. In 2D it's a rectangle; in 3D it's a rectangular prism. Two common representations:


**Min-max representation**: store the box as two corner points: the minimum corner $\mathbf{p}_{\min} = (x_{\min}, y_{\min}, z_{\min})$
**Center-extent representation**: store the box as a center point $\mathbf{c}$
The two are interchangeable. Min-max is more convenient for overlap tests (compare components directly); center-extent is more convenient for "find the AABB containing this point" (test $|p - c| \leq h$
In code, an AABB is often `struct AABB { Vector3 min, max; }` or `struct AABB { Vector3 center, extents; }`.


## 13.2 AABB vs AABB overlap


The simplest overlap test in the book. Two AABBs overlap iff their intervals overlap on every axis:


$\text{overlap}(A, B) = \bigwedge_{i \in \{x, y, z\}} (A.\min_i \leq B.\max_i \text{ AND } B.\min_i \leq A.\max_i)$. Sum of radii: 9. Since 8 &#x3C; 9, the spheres overlap. The overlap depth is 1 (the spheres' surfaces are 1 unit inside each other along the line connecting their centers).

---

# Chapter 14a: SAT for 2D Convex Polygons — The Workhorse for Convex Shapes


The Separating Axis Theorem (SAT) is the most-used precise collision algorithm in 2D games. For two convex polygons (triangles, quadrilaterals, hexagons, arbitrary convex shapes), SAT decides overlap-or-not, and when they overlap, computes the minimum push to separate them.


The theorem is simple to state, the algorithm is straightforward, and the implementation is short. The catch is that **convexity is a precondition, not a detail**: SAT only works on convex shapes. Concave shapes must be decomposed into convex pieces first, and each piece is tested separately. We'll cover the algorithm, the implementation, and the convexity requirement, then extend to 3D in Chapter 14b.


## 14a.1 The theorem


> **Separating Axis Theorem (2D)**: Two convex polygons are disjoint (do not overlap) iff there exists an axis (a 1D line direction) along which the projections of the two polygons do not overlap.


Contrapositive: two convex polygons overlap iff their projections overlap on every axis.


The geometric intuition: if you can find a line such that you can draw the two polygons on either side of the line without them touching, the polygons are separated. The "axis" is perpendicular to that separating line — the axis along which the polygons project to disjoint intervals.


For convex shapes, the candidate separating axes are limited to the **edge normals** of the two polygons. You don't need to check all possible directions; just the normals to each edge of each polygon. In 2D, a polygon with $m$
If you find any axis along which the projections don't overlap, the polygons are separated — return "no overlap." If all axes give overlapping projections, the polygons do overlap.


## 14a.2 Projecting a polygon onto an axis


For each axis (a unit direction $\hat{\mathbf{a}}$

```
def project_polygon_onto_axis(polygon_vertices, axis):
    min_proj = infinity
    max_proj = -infinity
    for v in polygon_vertices:
        proj = dot(v, axis)
        min_proj = min(min_proj, proj)
        max_proj = max(max_proj, proj)
    return (min_proj, max_proj)
```


Each vertex projects to a scalar (the dot product with the axis). The min and max of these scalars are the endpoints of the projection interval. The interval is "the shadow the polygon casts when light shines from infinity along $\hat{\mathbf{a}}$
## 14a.3 Testing interval overlap


Two intervals $[a_1, a_2]$
If the projections don't overlap on a given axis, that axis is a **separating axis** — the polygons are separated, and we return early.


## 14a.4 The SAT algorithm


Putting it together:


```
def sat_2d(polygon_a, polygon_b):
    # Get candidate axes (edge normals of both polygons)
    axes_a = compute_edge_normals(polygon_a)
    axes_b = compute_edge_normals(polygon_b)
    all_axes = axes_a + axes_b

    for axis in all_axes:
        (a_min, a_max) = project_polygon_onto_axis(polygon_a, axis)
        (b_min, b_max) = project_polygon_onto_axis(polygon_b, axis)
        if a_max &#x3C; b_min or b_max &#x3C; a_min:
            return False  # separating axis found; no overlap

    return True  # no separating axis found; polygons overlap
```


For each axis, project both polygons and compare intervals. If any axis separates, return False. Otherwise, return True.


Computing edge normals: for each edge from vertex $v_i$
## 14a.5 Computing the minimum translation vector (MTV)


When the polygons overlap, we often need to know how to push them apart — the **minimum translation vector** (MTV). The MTV is the smallest vector you can add to polygon A's position to make it just barely not overlap polygon B.


The MTV is along the axis with the **smallest overlap distance**. Here is why: to separate the polygons, we must push them far enough to clear the overlap on whichever axis we choose. On the axis with the smallest overlap, the required push is shortest. On any other axis, the required push is larger (the overlap is larger). Since we test all face-normal axes — the only candidates for the minimum push direction between convex polygons — the axis with the smallest overlap gives the minimum-length separation vector by definition.


For each axis tested, compute the overlap:


$\text{overlap} = \min(a_{\max}, b_{\max}) - \max(a_{\min}, b_{\min})$

---

# Chapter 14b: SAT in 3D for Convex Polyhedra — How the 2D Move Extends and What Breaks


The 2D Separating Axis Theorem (Chapter 14a) extends to 3D, with one important wrinkle: the candidate axis family grows. In 2D, the candidate axes are the edge normals of each polygon. In 3D, the candidate axes are the face normals of each polyhedron — plus, critically, the **cross products of edge pairs** (one edge from each polyhedron). Missing the cross-edge axes is the standard bug in beginner 3D SAT implementations; the test seems to work for most configurations and fails for specific angles where the cross-edge axis is the actual separating direction.


This chapter walks through the 3D extension, with the canonical worked example: two oriented bounding boxes (OBBs). Each OBB has 3 face normals (its three axes); the two-OBB pair has 9 edge-cross-edge axes (3 edges from each, 3 × 3 = 9). Total: 15 candidate axes. This is the SAT-3D-for-OBB algorithm, used by every physics engine that handles OBBs.


## 14b.1 The new candidate-axis family


In 2D, the separating axes are perpendicular to the edges of the polygons (edge normals). In 3D, the separating axes are perpendicular to the faces of the polyhedra (face normals). Same idea, one dimension up.


But there's another family of candidate axes in 3D that doesn't exist in 2D: the cross products of edge pairs from the two polyhedra. Why?


Consider two boxes oriented at arbitrary angles. The separating line (if any) might lie in a plane that is:


1. **Parallel to a face of one box** — separating axis is that face's normal.
2. **Parallel to a face of the other box** — separating axis is that face's normal.
3. **Perpendicular to one edge from each box** — separating axis is the cross product of those two edges.


The third case is unique to 3D. In 2D, "edges" are line segments and there's no analog of cross-product-of-edges (the cross product of two 2D vectors is a scalar, not a direction). In 3D, two edges can form a "wedge" between them; the perpendicular to this wedge is a separating-axis candidate.


For two OBBs with 3 mutually-perpendicular edges each, there are 3 × 3 = 9 edge-cross-edge axes. Combined with the 3 face normals from each box (6 total face normals), that's **15 candidate axes** for SAT-3D-OBB. Standard.


## 14b.2 SAT-3D algorithm


```
def sat_3d(polyhedron_a, polyhedron_b):
    axes = []
    # Face normals from each polyhedron
    for face in polyhedron_a.faces:
        axes.append(face.normal)
    for face in polyhedron_b.faces:
        axes.append(face.normal)
    # Edge-cross-edge axes
    for edge_a in polyhedron_a.edges:
        for edge_b in polyhedron_b.edges:
            cross = cross_product(edge_a, edge_b)
            if magnitude(cross) > epsilon:  # skip parallel edges (cross is zero)
                axes.append(cross.normalized())

    for axis in axes:
        (a_min, a_max) = project_polyhedron_onto_axis(polyhedron_a, axis)
        (b_min, b_max) = project_polyhedron_onto_axis(polyhedron_b, axis)
        if a_max &#x3C; b_min or b_max &#x3C; a_min:
            return False  # separating axis found

    return True  # all axes show overlap
```


The structure is identical to 2D SAT; only the axis list is different. The projection step is also identical (dot each vertex with the axis; take min and max).


For OBBs specifically, the projection of an OBB onto an axis is particularly clean: the projection interval is centered on the OBB's center's projection onto the axis, with half-length equal to the sum of the absolute values of the OBB's half-extents projected onto the axis. About 9 floating-point operations per OBB projection. (No need to project all 8 corners individually.)


## 14b.3 The 15-axis enumeration for two OBBs


Concrete enumeration for two OBBs $A$
**6 face normals**:


**9 edge-cross-edge**:
7. $\hat{\mathbf{a}}_x \times \hat{\mathbf{b}}_x$
Each cross product is normalized (the cross's magnitude depends on the angle between the axes; small magnitudes mean nearly-parallel edges and need a degenerate-case check).


For each of the 15 axes, project both OBBs and check interval overlap. Cost: 15 axes × ~20 operations per axis = ~300 operations per OBB-OBB pair. About 1 microsecond per pair on modern hardware. For broad-phase use this is too slow; for narrow-phase on AABB-prefiltered pairs, it's perfect.


## 14b.4 The cost growth from 2D to 3D


In 2D, SAT for two polygons with $m_1$
For OBBs: $3 + 3 + 3 \cdot 3 = 15$
For two complex convex meshes with, say, 50 faces and 75 edges each: $50 + 50 + 75 \cdot 75 = 5,725$
For complex convex meshes, **GJK** (Chapter 15) is faster because its cost is approximately constant per pair (independent of mesh complexity), about 200-500 operations regardless of vertex count. The crossover where GJK beats SAT is at maybe 8-12 faces per polyhedron. Engines pick:


- **SAT**: for OBBs, simple convex shapes (a few faces). Specialized, optimized routines.
- **GJK**: for general convex meshes (many faces). One algorithm handles all shape types.


The dungeon crawler's dynamic objects (characters, projectiles) typically use OBB or capsule hitboxes — SAT or specialized circle/sphere routines. Complex props (a 3D barrel, a chandelier) might use the convex hull of their mesh — GJK.


## 14b.5 The edge-cross-edge axis case


Why are edge-cross-edge axes necessary?


Consider two OBBs both axis-aligned with the world (i.e., AABBs). Their face normals are the 6 coordinate-axis directions. The 9 edge-cross-edge axes are the cross products of $\hat{\mathbf{x}} \times \hat{\mathbf{x}} = \mathbf{0}$
Now rotate one OBB by 30° about $\hat{\mathbf{y}}$
**Concrete example**: A 2x2x2 cube A axis-aligned at origin. A 2x2x10 box B oriented at 45° about $\hat{\mathbf{y}}$
Test 6 face normals: each shows overlap (the projections of A and B onto each face normal of either box overlap).


Test 9 edge-cross-edge axes: one specific axis shows separation — the cross product $\hat{\mathbf{a}}_y \times \hat{\mathbf{b}}_z$, perpendicular to both edges and lying in A and B's shared horizontal plane.

---

# Chapter 15: GJK (Gilbert-Johnson-Keerthi) — When Convex Shapes Aren't Polygons


SAT (Chapter 14a-b) handles convex polygons and polyhedra by enumerating candidate separating axes from edges and faces. For shapes with explicit faces, this is fine. But what about shapes that have no faces — capsules (cylinders with hemispherical caps), ellipsoids, cones, infinite planes, swept volumes? They are convex but lack a finite set of "face normals" to enumerate. SAT can't directly handle them.


The **GJK algorithm** (Gilbert-Johnson-Keerthi, 1988) handles any convex shape — polygons, capsules, ellipsoids, cones, even unusual ones — as long as you can answer one question about the shape: "given a direction $\hat{\mathbf{d}}$
GJK is the workhorse of modern physics engines (Unreal's Chaos, the Bullet library, ODE) for convex collision. It's a clean, elegant algorithm once you see the picture; the algebra inside is intricate but the conceptual structure is straightforward. This chapter builds the picture, walks through one iteration, and shows how GJK plus its sibling EPA (Expanding Polytope Algorithm) gives both overlap detection and contact information.


## 15.1 The support function


The **support function** of a convex shape $C$
For specific shapes:


For any convex shape you can describe by a support function, GJK works. This is what makes GJK universal.


## 15.2 The Minkowski difference


GJK's key insight: define a new shape called the **Minkowski difference** of $A$
$A \ominus B = \{ \mathbf{a} - \mathbf{b} : \mathbf{a} \in A, \mathbf{b} \in B \}$← PreviousChapter 14b: SAT in 3D for Convex Polyhedra — How the 2D Move Extends and What BreaksNext →Spatial Partitioning — Uniform Grids, Quadtrees, and BVH•*The chapter crowns GJK plus EPA as the modern convex-collision standard. Want to step through one simplex iteration by hand, or move on to the broad-phase structures in Ch 16?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 16: Spatial Partitioning — Uniform Grids, Quadtrees, and BVH


The dungeon crawler from Chapter 12 stress-tested cleanly at 10 objects. At 10,000 simultaneous projectiles — the number a real dungeon crawler might generate during an explosion sequence — Chapter 12's $O(N^2)$
Broad phase needs to find "potentially overlapping pairs" out of $N$
Three classic structures dominate game engines:


- **Uniform grid**: divide the world into a regular grid of cells; each object lives in cells it overlaps. Query "objects near $\mathbf{p}$
**Quadtree (2D) / Octree (3D)**: recursive subdivision of space. Each cell that contains too many objects splits into 4 (or 8) sub-cells. Works well when objects are clustered.
- **Bounding Volume Hierarchy (BVH)**: a tree where each node is the AABB of its descendants. Supports fast queries (descend the tree, prune branches whose AABBs don't intersect the query). Works for both static and dynamic scenes; the standard for modern physics broad phase.


This chapter walks through each, comparing their construction, query, and update costs. By the end, you'll know which structure to pick for your scene's characteristics and how to reason about scale issues like "what if I have 100,000 projectiles?"


## 16.1 Why naive doesn't scale


Repeat from Chapter 12: $N$
The fix: a data structure that, per object per frame, lets you find "objects near this object" in much less than $O(N)$ for dense ones), the total broad-phase cost is $O(N \cdot k)$

---

# Chapter 17: Continuous Collision Detection — The Fix for "The Bullet Went Through the Wall"


Every collision test in Chapters 13-16 has been **discrete**: tested at the current frame's position (or sometimes at the previous frame's position, then again at the current). This works when objects move slowly relative to obstacle thickness. It fails when an object moves more than its own width (or the obstacle's width) in a single frame — the object can pass *through* the obstacle between samples without ever overlapping at either sample time. That's **tunneling**, and it's the classic high-speed bug.


The fix is **continuous collision detection (CCD)**: instead of asking "are these objects overlapping right now?", ask "did these objects overlap at any time during the last frame's motion?" The math is harder (you're solving for a time-of-impact, not just a yes/no), the algorithms are slower, and engines don't enable CCD by default for performance reasons. But for fast-moving objects (bullets, projectiles, fast-moving characters), CCD is essential.


## 17.1 The tunneling problem


A projectile of width 0.1 unit moves at 60 units per second. The game runs at 60 FPS, so each frame is 1/60 second; the projectile moves 1 unit per frame. A wall is 0.5 units thick.


Frame N: projectile at position 5; wall from position 6 to 6.5.
Frame N+1: projectile at position 6 (moved 1 unit). Is it overlapping the wall? The projectile's leading edge at Frame N+1 is at 6.05 (center 6 plus radius 0.05); the wall is at 6 to 6.5; the two overlap. Discrete collision detection at Frame N+1 catches it. Good.


But change the speed to 600 units per second. Each frame the projectile moves 10 units. Frame N: at position 5. Frame N+1: at position 15. The wall (at 6 to 6.5) is between these positions; the projectile passes through it, but at no single frame sample is the projectile overlapping the wall. Discrete collision misses it entirely. **Tunneling.**


This happens with bullets, fast projectiles, fast-moving characters (high-speed dashes), and physics simulations where objects momentarily gain large velocities (explosions, falls from great heights).


## 17.2 The swept-shape approach


The CCD idea: instead of testing the projectile's AABB at frame N+1, test the **swept volume** — the volume traced out by the projectile as it moves from frame N to frame N+1.


For a projectile moving in a straight line, the swept volume is the union of all positions the projectile passes through. For a sphere moving in a straight line: a capsule (the sphere's diameter swept along the motion direction). For an AABB moving in a straight line: a swept AABB (the bounding box of start and end positions; conservative but easy to compute).


If the swept volume overlaps an obstacle, there's a potential collision. Then a more careful per-pair test (described below) computes the exact time of impact.


## 17.3 Time-of-impact computation


For specific shape pairs, the time-of-impact (TOI) can be computed analytically.


**Sphere vs plane**: a sphere of radius $r$
The TOI (when sphere surface first touches plane) is:


$t_{\text{toi}} = \frac{(\hat{\mathbf{n}} \cdot \mathbf{p} - d) - r}{-\hat{\mathbf{n}} \cdot \mathbf{v}}$← PreviousSpatial Partitioning — Uniform Grids, Quadtrees, and BVHNext →Pathfinding as a Graph Problem — Dijkstra's Algorithm Reframed for Game Maps•*Layer III wraps here — broad phase plus narrow phase plus CCD as the full toolkit, with pathfinding up next. Want to dig into conservative advancement, or jump to Dijkstra in Ch 18?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 18: Pathfinding as a Graph Problem — Dijkstra's Algorithm Reframed for Game Maps


The dungeon crawler now has enemies that can detect the player (Chapter 5's vision cones) and collide with walls (Chapter 17's collision system). What it can't yet do is have those enemies *move* toward the player through a complex dungeon — around corners, through doorways, avoiding obstacles. That requires **pathfinding**: given a starting position, a target position, and a representation of the navigable space, find the shortest (or best-cost) sequence of moves that gets from start to target.


The standard formulation reduces pathfinding to a **graph problem**. The dungeon's navigable space is discretized into nodes (tiles, waypoints, or polygon centers); the legal moves are edges with costs (typically Euclidean distance). Then any graph-search algorithm finds the shortest path. The classical algorithm is **Dijkstra's** (1959, Edsger Dijkstra), which we cover in this chapter. Chapter 19 improves on it with A*, which uses a heuristic to focus the search toward the goal.


## 18.1 The graph model


A **graph** $G = (V, E)$
- **Nodes** represent positions in the game world. For a tile-based dungeon: each walkable tile is a node. For a waypoint system: each waypoint placed by a designer is a node. For a navmesh (Chapter 20): each polygon's center is a node.
- **Edges** represent legal moves between nodes. For tiles: each tile connects to its 4 or 8 neighbors. For waypoints: each waypoint connects to other waypoints that are visible (no walls between).
- **Edge weights** represent the cost of traversal. Typically Euclidean distance (for "find the shortest path"); can be higher for difficult terrain ("swamp tiles cost 3x"), lower for desirable paths ("road tiles cost 0.5x").


A path is a sequence of nodes connected by edges. The cost of a path is the sum of its edge weights. The **shortest path** minimizes this cost.


## 18.2 The tile-based dungeon example


Consider a small 4x4 dungeon:


```
. . . X
. X . .
. X X .
. . . G
```


- `.` = walkable tile (a node).
- `X` = wall (no node).
- `G` = goal tile.
- Start: top-left (0, 0).


Each walkable tile is a node. Each walkable tile connects to its 4 neighbors (up, down, left, right) that are also walkable, with edge weight 1 (one step). If we allow diagonal moves, also connect 4 diagonal neighbors with edge weight $\sqrt{2}$ (or 1.414, or just 1 for simplicity).

---

# Chapter 19: A* and the Role of Heuristics — Admissibility, Consistency, and the Optimality Theorem


Dijkstra finds shortest paths but explores in all directions equally — wasting work on nodes far from the goal. A* (pronounced "A-star," published by Hart, Nilsson, and Raphael in 1968) is Dijkstra with a smart priority function: it prioritizes nodes that are *both* close to the start *and* estimated to be close to the goal. The estimation comes from a **heuristic function** — a problem-specific function that estimates the remaining cost from any node to the goal.


A* is the dominant pathfinding algorithm in games. Every NavMesh agent, every RTS unit, every chasing enemy in modern games uses A* (or a variant). This chapter covers A* properly: the algorithm, the admissibility and consistency properties that make it optimal, and the heuristic choices for grids and navmeshes.


## 19.1 The A* algorithm


A* modifies Dijkstra by changing the priority function. Dijkstra prioritizes nodes by $g(n)$

```
def a_star(graph, start, goal, heuristic):
    g_scores = {start: 0}
    came_from = {}
    visited = set()
    priority_queue = PriorityQueue()
    f_start = heuristic(start, goal)
    priority_queue.push(start, f_start)

    while priority_queue:
        current = priority_queue.pop_smallest_f()
        if current == goal:
            return reconstruct_path(came_from, start, goal)
        if current in visited:
            continue
        visited.add(current)

        for neighbor, edge_cost in graph.neighbors(current):
            if neighbor in visited:
                continue
            tentative_g = g_scores[current] + edge_cost
            if tentative_g &#x3C; g_scores.get(neighbor, infinity):
                g_scores[neighbor] = tentative_g
                came_from[neighbor] = current
                f = tentative_g + heuristic(neighbor, goal)
                priority_queue.push(neighbor, f)

    return None  # no path found
```


The structure is nearly identical to Dijkstra. The only changes:


1. The priority is $f(n) = g(n) + h(n)$
The heuristic function is consulted each time a node is added to the queue.


## 19.2 Common heuristics


The heuristic estimates "cost from $n$
**Manhattan distance** (taxicab distance, L1 norm):


$h(n) = |n.x - \text{goal}.x| + |n.y - \text{goal}.y|$

---

# Chapter 20: Navigation Meshes — Why Game AI Doesn't Path on the Tilemap Anymore


A tile-based grid is a fine pathfinding structure for small dungeons (Chapter 18-19's examples). For real game maps — open-world terrain, multi-floor buildings, organic cave systems — tiles are wrong for two reasons. First, tile grids scale poorly: a 1km × 1km map at 1-meter tiles is a million nodes, slow for A* even with hierarchical optimization. Second, tile-based paths look bad — zigzaggy axis-aligned movements through open spaces where a diagonal line would be more natural.


The solution: **navigation meshes** (navmeshes). The walkable region of the map is decomposed into convex polygons. Each polygon is a node; adjacent polygons share an edge. Paths are computed on this graph (A*), then smoothed using the **funnel algorithm** to produce a straight line where possible. The resulting paths look natural, the graph is small (tens to hundreds of polygons for a typical level), and the pathfinding is fast.


This chapter introduces the navmesh concept, A* on a navmesh, and the funnel algorithm for path smoothing.


## 20.1 What a navmesh is


A navmesh is a collection of convex polygons covering the walkable surface. Properties:


- Each polygon represents a region where a character can stand and move freely (no obstacles within).
- Adjacent polygons share an edge — characters can move from one to the next without crossing obstacles.
- The polygon size adapts to local complexity: large polygons in open areas, smaller polygons near walls and corners.


Visually, a navmesh looks like a triangle/quad-strip tiling of the walkable area. Each polygon is a node in the pathfinding graph; the edges of the graph are the shared boundaries between polygons.


For the dungeon crawler: a typical dungeon room might be 1-3 convex polygons (or many if the room shape is complex). Corridors are strips of polygons. The whole dungeon's navmesh has perhaps 50-200 polygons — orders of magnitude fewer than tile-grid nodes.


## 20.2 Building a navmesh


Generating a navmesh from level geometry is an offline process (done at level-build time, not at runtime). The typical pipeline (used by Recast &#x26; Detour, the industry-standard library):


1. **Voxelize the world**: convert level geometry into a 3D voxel grid. Each voxel records whether it's walkable (the character can stand there).
2. **Extract walkable surface**: from the voxel grid, identify cells where a character can stand (enough clearance, slope below threshold, etc.).
3. **Detect open regions**: cluster connected walkable cells into "regions" (e.g., one region per room).
4. **Contour extraction**: trace the outline of each region.
5. **Polygonize**: convert each region's outline into a set of convex polygons (typically triangles).
6. **Connect polygons**: identify shared edges and build the adjacency graph.


The output is the navmesh: a list of polygons and an adjacency graph. The process takes seconds to minutes for a full level, depending on map size and parameters.


Some games regenerate parts of the navmesh dynamically when level geometry changes (a door opens, a wall is destroyed). Most engines support this via tile-based navmesh updates: divide the navmesh into "tiles" (chunks); regenerate only the affected tile when geometry changes.


## 20.3 A* on a navmesh


A* on the navmesh is the same algorithm as before, but with the navmesh's polygon graph as input.


```
def a_star_navmesh(navmesh, start_position, goal_position):
    start_poly = navmesh.find_polygon_containing(start_position)
    goal_poly = navmesh.find_polygon_containing(goal_position)
    if start_poly == goal_poly:
        return [start_position, goal_position]  # direct line within the polygon
    # Standard A* on the polygon adjacency graph
    polygon_path = a_star_on_graph(navmesh.graph, start_poly, goal_poly,
                                   heuristic=lambda p, g: euclidean(p.centroid, g.centroid))
    # Refine: smooth the polygon path into a straight line through the polygons
    return funnel_algorithm(polygon_path, start_position, goal_position)
```


Two stages:


1. **Polygon-level A***: find the sequence of polygons from start to goal. Fast (small graph).
2. **Funnel smoothing**: convert the polygon sequence into a smooth path of waypoints. This is the math innovation of navmesh pathfinding.


## 20.4 The funnel algorithm


A* on the polygon graph gives a sequence of polygons, but not a path through them. The naïve approach — walk from polygon centroid to centroid — gives a jagged zigzag. The **funnel algorithm** computes the straight-line path that's shortest while staying inside the polygon sequence.


The idea: maintain a "funnel" — a wedge from the current waypoint expanding through the remaining polygon sequence. The funnel's left edge and right edge are bounded by the polygons' shared edges. As we advance through the polygon sequence, the funnel's edges tighten. When the funnel becomes degenerate (left edge crosses right edge), the path has a corner — add a waypoint there and start a new funnel.


The algorithm (Lee and Preparata, 1984; widely used in navmesh pathfinding):


```
def funnel(polygon_path, start, goal):
    portals = compute_portals(polygon_path)  # shared edges between consecutive polygons
    path = [start]
    apex = start
    left_apex = start
    right_apex = start

    for portal in portals + [(goal, goal)]:  # treat goal as final portal
        left, right = portal

        # Update right side
        if signed_area(apex, right_apex, right) &#x3C;= 0:
            if apex == right_apex or signed_area(apex, left_apex, right) > 0:
                right_apex = right
            else:
                # Right crossed left; tighten apex to left_apex
                apex = left_apex
                path.append(apex)
                left_apex = apex
                right_apex = apex
                continue

        # Update left side
        if signed_area(apex, left_apex, left) >= 0:
            if apex == left_apex or signed_area(apex, right_apex, left) &#x3C; 0:
                left_apex = left
            else:
                apex = right_apex
                path.append(apex)
                left_apex = apex
                right_apex = apex
                continue

    if path[-1] != goal:
        path.append(goal)
    return path
```


(The `path[-1] != goal` guard avoids a double-append in the rare case where the final apex-tightening iteration already pushed `goal` onto `path` — for instance, when the goal sits exactly on the funnel's left or right edge at the moment the portal-loop ends.)


The signed_area function uses the 2D pseudo-cross from Chapter 3: `cross(b - a, c - a)`. Positive means "c is to the left of ab"; negative means "c is to the right of ab." The funnel algorithm uses these orientation tests to decide whether the left/right portal endpoints expand or contract the funnel.


Cost: $O(n)$
The output is a sequence of waypoints — a path that's straight wherever possible and bends only at necessary corners. Visually natural; navigation-friendly.


## 20.5 Worked example


Consider three polygons in a row: P1, P2, P3, with the character path traversing them left-to-right. P1 and P2 share edge (a, b); P2 and P3 share edge (c, d). Character starts at S inside P1 and walks toward goal G inside P3.


Portals: [(a, b), (c, d)]. To assign "left" vs "right" we use the 2D pseudo-cross from Chapter 3 applied to (forward direction) × (vertex - apex). For each portal, the endpoint with positive pseudo-cross is the *left* endpoint as seen by a character walking from apex toward the portal; negative is *right*. Suppose we run this test on (a, b) and find a on the left, b on the right.


Funnel initialization: apex = S, left_apex = S, right_apex = S.


Process portal (a, b):


- Right side: `signed_area(S, S, b) = 0`, so the apex==right_apex branch (line 78) fires and right_apex ← b. Funnel right edge opens up to S→b.
- Left side: same pattern with a; left_apex ← a. Funnel left edge opens up to S→a.
- Funnel is now the wedge between S→a (left) and S→b (right).


Process portal (c, d):


- Test where c falls relative to the current funnel using `signed_area(apex, left_apex, c)` (sign tells us "is c to the left of S→a?") and `signed_area(apex, right_apex, c)` ("is c to the right of S→b?").
- If c is *inside* the wedge (between the two existing apex-edges), it tightens left_apex ← c.
- If c is *outside on the left* (left of S→a), the path must bend through left_apex; we add left_apex to `path`, reset apex = left_apex, and restart the funnel from there.
- Symmetric test for d on the right side.


Process goal G (the synthetic `(goal, goal)` portal): the same orientation test settles whether the path goes straight from the current apex to G (G inside the wedge) or needs one more corner bend.


Final path: a sequence of waypoints from S to G, straight wherever the funnel didn't pinch.


For typical navmesh paths, the funnel reduces a polygon-centroid-zigzag path (perhaps 20 waypoints) to a smooth path (2-5 waypoints). Movement looks natural.


## 20.6 Path following and steering


The final path is a list of waypoints. The character moves toward the next waypoint, then advances when close enough.


```
def follow_path(character, path, dt):
    if character.path_index >= len(path):
        return  # done
    target = path[character.path_index]
    direction = (target - character.position).normalized()
    character.velocity = direction * character.speed
    character.position += character.velocity * dt
    if distance(character.position, target) &#x3C; 0.5:
        character.path_index += 1
```


For more sophisticated steering (smoothing curves, avoiding other characters, slowing on approach), see **steering behaviors** (Reynolds 1999) — a separate topic that complements pathfinding. Engines provide steering as part of the NavMesh agent system.


## 20.7 The dungeon-crawler's navmesh


For the dungeon, the navmesh is generated at level-load time from the room/corridor geometry. Each room becomes a few polygons; corridors become strips of polygons. The graph has ~100 nodes for a typical multi-room dungeon.


Pathfinding: enemy A* on the polygon graph, then funnel smoothing. Total cost per query: well under 1 ms. Multiple enemies can pathfind per frame without significant CPU cost.


For dynamic obstacles (a door that closes, a wall that breaks), the navmesh is regenerated for the affected tile. Engine APIs support this via "navmesh modifier" components.


## 20.8 Boxed vs Built


Engines provide navmesh systems out of the box:


- **Unity**: NavMesh + NavMeshAgent + NavMeshObstacle. Bake navmesh from the editor; agents handle pathfinding and path-following.
- **Unreal**: Recast &#x26; Detour-based NavMesh + AI Controller + Crowd. Same pattern.
- **Godot**: NavigationServer + NavigationAgent + NavigationRegion + NavigationObstacle. Same pattern.


The "Built" insight: the engine's navmesh is the standard architecture. Building custom pathfinding (on a tile grid or graph) is appropriate for specific use cases (procedural dungeons, RTS unit pathfinding) but for most games the engine's navmesh is the right answer.


### Common Misconception


**"Tile grids are simpler than navmeshes."** True for tiny maps. For real game maps, navmeshes have orders of magnitude fewer nodes and produce better-looking paths. The complexity of navmesh generation is hidden in the engine's bake step.


**"The funnel algorithm is exotic."** It's the standard last step of navmesh pathfinding. Every NavMesh agent uses it (often called "string pulling" in some literature).


**"Navmeshes can't handle dynamic obstacles."** Most engines support dynamic obstacles via "navmesh modifiers" or "obstacles" that locally override the navmesh. The character will path around them.


### When This Goes Wrong


1. **"My NavMesh agent walks through walls."** The navmesh wasn't regenerated after geometry changes. Rebake.


2. **"Characters get stuck on corners."** The navmesh polygon shapes are too tight at corners. Increase the "agent radius" in the bake settings to leave more clearance.


3. **"Paths are jagged."** The funnel algorithm isn't being applied, or the navmesh polygons are very small. Check the engine's path smoothing options.


4. **"Pathfinding is slow despite small navmesh."** Many simultaneous queries. Use crowd manager (DetourCrowd) for batch pathfinding with shared work.


## What Engines Do With This (Godot first)


**Godot**: NavigationServer3D (and 2D). NavigationRegion baked from geometry; NavigationAgent for pathfinding queries. Server-based design for thread-safety.


**Unity**: NavMesh system. Bake from editor; runtime modification via NavMeshSurface and NavMeshLink components. NavMeshAgent provides the high-level API.


**Unreal**: Recast &#x26; Detour Navigation. Navmesh baked offline; can be dynamically regenerated. AI Controller's MoveToLocation uses A* + funnel. Crowd simulation via DetourCrowd for many simultaneous agents.


All three use essentially the same algorithm stack: navmesh generation → A* + funnel → steering. The engine APIs differ; the underlying architecture is universal.


## 20.X Exercises


### Concept Check


**Q1.** Why are navmeshes preferred over tile grids for game pathfinding?


Hint
Two main reasons: graph size and path naturalness.


**Answer:**


1. **Graph size**: a navmesh has tens to hundreds of polygons; a tile grid has thousands to millions of tiles. A* on a navmesh is orders of magnitude faster.
2. **Path naturalness**: navmesh paths (after funnel smoothing) are straight lines where possible, with bends only at necessary corners. Tile-grid paths are axis-aligned and look jagged.


Plus: navmeshes adapt polygon size to local complexity (large polygons in open areas, small near corners), which is efficient. Tile grids have uniform resolution everywhere.


**Q2.** What does the funnel algorithm do?


Hint
Turn a polygon path into a smooth waypoint path.


**Answer:** The funnel algorithm converts a sequence of polygons (output of A*) into a sequence of waypoints — a smooth path through the polygon sequence. It maintains a "funnel" wedge through the remaining polygons and inserts corners at the points where the funnel collapses; see §20.4 for the orientation-test details.


Cost: $O(n)$
The result: paths that look natural (straight when possible, bending only at necessary corners) instead of jagged centroid-to-centroid zigzags.


**Q3.** What is a "portal" in navmesh pathfinding?


Hint
The shared edge between two adjacent navmesh polygons.


**Answer:** A portal is the shared edge between two adjacent navmesh polygons. When a path crosses from one polygon to the next, it crosses through the portal. The funnel algorithm uses portal endpoints (left and right of the shared edge) to compute the optimal crossing point.


For a polygon path of $n$
### Application Problems


**Q1.** Describe the navmesh you'd generate for a typical dungeon room (rectangular, 10x10 units) with a pillar in the middle (a 2x2 square obstacle).


Hint
The walkable region is the rectangle minus the pillar. Decompose into convex polygons.


**Answer:** The walkable region is the 10x10 rectangle with a 2x2 hole in the middle. Convex decomposition: probably 4 rectangles around the pillar:


- North strip (above pillar): 10 wide × 4 tall.
- South strip (below pillar): 10 wide × 4 tall.
- West strip (left of pillar): 4 wide × 2 tall.
- East strip (right of pillar): 4 wide × 2 tall.


Or, alternatively, 4 L-shaped regions (each covering one quadrant of the room with the pillar's corner removed) — but L-shapes are not convex. The strip decomposition is convex.


4 polygons, with 4 portals (shared edges between adjacent strips). A* through these 4 polygons is trivial; the funnel algorithm produces a path around the pillar.


For an enemy in the southwest corner trying to reach the northeast corner: A* path is something like [SW strip, S strip, E strip, NE strip] (4 polygons). Funnel might produce 3-4 waypoints, with corners at the pillar's south-west and north-east corners.


**Q2.** Two navmesh polygons share an edge (a, b). A character is at position S inside polygon 1; goal at G inside polygon 2. Apply the funnel algorithm by hand for this two-polygon path.


Hint
The portal is (a, b). Check if G is within the funnel from S through (a, b).


**Answer:** The funnel from S through portal (a, b) is the triangular region bounded by line Sa (left edge) and line Sb (right edge) (assuming a is the left endpoint and b the right of the portal as seen from S).


If G is within this triangle: the path from S to G goes straight; no intermediate waypoints. Result: [S, G].


If G is outside the triangle on the left (beyond line Sa): the path must bend at a. Result: [S, a, G].


If G is outside on the right (beyond line Sb): bend at b. Result: [S, b, G].


The orientation tests (signed_area or 2D pseudo-cross) determine which case. For the dungeon crawler with paths through doorways, the bending case is common (character has to go through the doorway, which is a specific corner of the portal).


**Q3.** A navmesh for a multi-floor building. How would you handle vertical connections between floors?


Hint
Stairs / ramps are navmesh polygons. Elevators / teleports are "off-mesh links."


**Answer:**


- **Stairs / ramps**: model as a normal navmesh polygon connecting the two floors. The agent walks along it normally. Slope and step-size constraints during bake determine which surfaces are walkable as ramps.


- **Elevators / teleports / jump-pads**: use **off-mesh links** — special navmesh edges that connect two polygons not via a shared edge but via a "teleport" or "action" transition. When the path includes an off-mesh link, the agent triggers the special action (call elevator, jump, teleport).


Multi-floor navmeshes are common in engines; Unity's NavMesh supports them natively (the bake handles vertical separation), Unreal's Recast supports them via tile stacking, Godot supports them via separate NavigationRegions per floor.


For the dungeon crawler with multiple floors connected by stairs: bake the navmesh once; the system handles vertical movement automatically.


### Think Deeper


**Q1.** Navmesh generation is offline (done at level build time). What's the cost of regenerating a portion of the navmesh dynamically (e.g., when a door opens)?


Hint
Per-tile rebuild. Cost depends on tile size.


**Discussion:** Modern navmesh systems are tile-based: the navmesh is divided into chunks (tiles, typically 32x32 voxels each). When level geometry changes within a tile, only that tile needs to be rebuilt. Adjacent tiles are unaffected (except possibly for boundary connections).


Per-tile rebuild cost:


- Voxelize the tile's region: 32³ = 32K voxels. Fast (a few milliseconds).
- Extract walkable surface, contour, polygonize: another few milliseconds.
- Reconnect to adjacent tiles: trivial.


Total per-tile rebuild: 5-20 ms. Often done asynchronously on a background thread to avoid frame-rate impact.


For a single door opening/closing: one or two tiles need rebuild. Total cost: 10-40 ms, distributed over multiple frames. Imperceptible to the player.


For larger destruction (a wall section collapses): more tiles affected. Engines often defer the rebuild until the destruction animation is complete, then rebuild over the next few frames.


The architectural insight: tile-based navmesh allows "mostly static, locally dynamic" worlds — supporting destruction and modifications without paying the cost of full-map rebuild.


**Q2.** Steering behaviors (Reynolds 1999) complement pathfinding for natural movement: arrive-at-target, slow-on-approach, avoid-other-agents, etc. How do they fit with the navmesh-pathfinding architecture?


Hint
Pathfinding gives waypoints. Steering controls how to move toward each waypoint.


**Discussion:** The two operate at different scales:


- **Pathfinding** (A* + funnel): "what waypoints to visit." Operates at the navmesh/global scale, with seconds-to-minutes timescale.
- **Steering** (seek, arrive, avoidance, etc.): "how to move toward the current waypoint." Operates per-frame, locally.


The combined architecture:


1. A* + funnel produces a path of waypoints.
2. Each frame, the steering system computes a velocity:

Seek the current waypoint.
3. Arrive (decelerate near the waypoint).
4. Avoid nearby agents (separation).
5. Match velocity with neighbors (cohesion, alignment) for flocking.
6. The velocity drives the character's movement.
7. When close to a waypoint, advance to the next.


For multi-agent scenarios (RTS, crowd simulation), local steering handles agent-vs-agent avoidance (which pathfinding can't because the other agents are dynamic). The result: characters that follow planned paths but adapt fluidly to each other.


The DetourCrowd library (used by Unreal, Godot, others) implements this exact architecture: pathfinding + steering with multi-agent avoidance.


## Chapter Summary


Navigation meshes are the standard data structure for pathfinding in modern games. They decompose the walkable region into convex polygons; each polygon is a node, adjacent polygons share an edge (portal). The graph is small (tens to hundreds of nodes); A* runs fast.


The funnel algorithm post-processes A*'s polygon path into a sequence of waypoints — a smooth path through the polygon sequence. The orientation tests use the 2D pseudo-cross from Chapter 3. Cost is $O(n)$
Navmesh generation is an offline process (Recast &#x26; Detour is the industry-standard library). Most engines support dynamic regeneration of navmesh tiles when geometry changes.


Combined with steering behaviors for per-frame movement and obstacle avoidance, navmesh pathfinding is the architectural backbone of every modern game's AI navigation. The engine handles the math; you set goal positions and the AI navigates.


Chapter 21 starts a new sub-topic in Layer IV: randomness. Game systems use randomness for loot drops, hit chances, procedural content, enemy decisions. The math of pseudo-random number generators (PRNGs) and the perception of randomness (Chapter 22) round out Layer IV before we move into Layer V (time, physics, and networking).


**Next reading**: Mikko Mononen, Recast &#x26; Detour documentation (recastnav.com) — the industry-standard navmesh generation pipeline, with the voxelization → contour → polygonize → connect stages explained at implementation depth.


---

© Socratopia — socratopia.app← PreviousA* and the Role of Heuristics — Admissibility, Consistency, and the Optimality TheoremNext →The Math of Pseudo-Randomness — LCGs, xorshift, and PCG•*Pathfinding plans the route, steering handles per-frame movement and agent-vs-agent dodging — that two-layer split is the whole architecture behind DetourCrowd and every modern crowd system. Want to walk through how to actually wire those two layers together in practice?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 21: The Math of Pseudo-Randomness — LCGs, xorshift, and PCG


Games use randomness everywhere: loot drops, critical-hit chances, enemy spawn locations, procedural dungeon layouts, weather patterns, NPC dialogue selection. The randomness is **pseudo-random**: deterministic algorithms that produce sequences with statistical properties similar to true randomness. We don't use true randomness (atmospheric noise, quantum sources) because we want reproducibility — the same seed should produce the same game (for replays, for fairness in multiplayer, for debugging).


This chapter introduces the math of pseudo-random number generators (PRNGs): what they are, how they work, what makes a good one, and the trade-offs between speed and quality. Chapter 22 turns to the perception side: why true randomness can feel "rigged" to players, and the techniques (bag draws, pity timers) for shaping perceived randomness.


## 21.1 What a PRNG is


A **pseudo-random number generator** is a deterministic function $f$
$x_{n+1} = f(x_n)$← PreviousNavigation Meshes — Why Game AI Doesn't Path on the Tilemap AnymoreNext →Perceived Randomness vs True Randomness — Bag Draws, Weighted Streaks, Pity Timers•*One seed per stream — combat, loot, AI, cosmetics each separate — is a pattern that genuinely changes how a project feels. Want to walk through applying it to yours?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 22: Perceived Randomness vs True Randomness — Bag Draws, Weighted Streaks, Pity Timers


A player in XCOM has a 90% chance to hit a shot. They miss. They miss again. They reload, take careful aim, miss a third time. The internet erupts: "the game is rigged." The 90% display is the math; the perception is "this can't be random." Both are true. Independent draws with high probability still produce streaks of failure; players see the streak and conclude the math must be lying.


This chapter is about the gap between **true randomness** (independent draws) and **perceived randomness** (what players expect to see). Game designers shape randomness to match player perception, using techniques like bag draws, weighted streaks, and pity timers. The math is straightforward; the design insights are deep.


## 22.1 The XCOM hit-chance problem


In a sequence of independent Bernoulli trials with success probability $p$


So three 90% misses in a row should happen 0.1% of the time — once per 1000 sequences. With XCOM having millions of players each taking many shots, hundreds or thousands of players will hit a 3-miss streak in any given week. Players don't see the millions of normal cases; they see their own streak and remember it.


This is **selection bias** combined with **innumeracy**. The math is correct; the perception is wrong. But for game design, perception matters more than math — a player who quits in frustration cares about felt fairness, not about Bernoulli trials.


## 22.2 What "random" means to players


Players generally don't expect statistical randomness. They expect:


- **Eventual variety**: rolling a 6-sided die 10 times should show most or all of the numbers.
- **No long runs**: a coin flipped 20 times shouldn't show 8 heads in a row.
- **High-probability events should happen often**: a 90% chance should hit 9 of 10 times.
- **Low-probability events should eventually trigger**: a 1-in-100 drop should appear within ~100 tries, not the 500 it actually takes for some unlucky players.


True random sequences violate all of these regularly. The fix: design the randomness to match player expectation, using one of several techniques.


## 22.3 Bag draws


Instead of independent rolls, sample without replacement from a "bag." When the bag is empty, refill and repeat.


Example: rolling a 6-sided die using a bag. The bag contains [1, 2, 3, 4, 5, 6]. Each roll draws one number without replacement; when the bag is empty, it refills.


Consequence: every 6 rolls, every number appears exactly once. No long streaks; guaranteed variety.


```
class BagDraw:
    def __init__(self, values):
        self.original = list(values)
        self.bag = []
    def next(self, rng):
        if not self.bag:
            self.bag = list(self.original)
        idx = int(rng.next_float() * len(self.bag))
        return self.bag.pop(idx)
```


Used in:


- **Tetris**: the "7-bag" generates each of the 7 piece types in random order before repeating. Guarantees no long droughts of any specific piece.
- **Card games**: shuffled deck = bag draw of cards.
- **Random encounters**: a bag of encounter types ensures variety.


Trade-off: less true randomness, more predictable. After seeing 5 of the 6 die values, you know the next is the missing one. For Tetris, the predictability is a feature (helps skilled players plan).


## 22.4 Weighted streak adjustment


For probability-based events (hit chances, loot drops), adjust the probability based on recent history. After a miss, increase the next hit probability; after a hit, reset.


Example: nominal 50% hit chance. Implementation:


```
class StreakAdjustedHitChance:
    def __init__(self, base_chance=0.5, increment=0.1):
        self.base = base_chance
        self.current = base_chance
        self.increment = increment
    def try_hit(self, rng):
        if rng.next_float() &#x3C; self.current:
            self.current = self.base  # reset
            return True
        else:
            self.current = min(1.0, self.current + self.increment)  # increase next time
            return False
```


After a miss, the chance increases by 10%; after another miss, 20% higher; etc. Eventually approaches 100%, guaranteeing a hit. After a hit, resets.


Effective hit rate over many trials: **strictly higher than the base** — because the scheme only raises the chance after misses and never lowers it after hits. For base = 0.5 / increment = 0.1, solving the Markov stationary distribution on the chain "state $i$
XCOM 2 (and the EU/EW remake before it) uses a variant of this technique on lower difficulty settings — missed shots gradually raise the chance, preventing the perceived "rigging." (The shipped XCOM implementation layers additional dynamic-difficulty adjustments on top of the basic streak scheme, so the effective rate seen by the player isn't exactly the Markov stationary value above; it's biased by mid-mission difficulty corrections.) On higher difficulties, the math is the raw probability with no streak adjustment.


## 22.5 Pity timers


A pity timer guarantees a rare event after $N$
Example: 1% chance to drop a legendary item per enemy kill. Pity timer: after 100 kills without a legendary, the next kill is guaranteed to drop one.


```
class PityTimerLootDrop:
    def __init__(self, base_chance=0.01, pity_threshold=100):
        self.base = base_chance
        self.pity = pity_threshold
        self.miss_count = 0
    def try_drop(self, rng):
        if self.miss_count >= self.pity:
            self.miss_count = 0
            return True  # guaranteed drop
        if rng.next_float() &#x3C; self.base:
            self.miss_count = 0
            return True
        else:
            self.miss_count += 1
            return False
```


Used in:


- **Hearthstone**: legendary cards have a pity timer guaranteeing one within every 40 packs.
- **Genshin Impact**: 5-star characters have a hard pity at 90 pulls.
- **Most modern gacha games**: explicit or hidden pity timers prevent extreme bad luck.


The pity timer raises the effective drop rate (it can't be below the nominal); for monetization-sensitive games, the nominal rate is set lower to compensate for the pity.


## 22.6 Soft pity (gradual probability increase)


A variant: instead of a hard pity guarantee, gradually increase the probability as failures accumulate.


Example: 1% base drop chance. After 50 misses, probability doubles to 2%. After 75 misses, 4%. After 90 misses, 8%. By 100 misses, 16%. Eventually, very high. The actual drop happens at the average ~70 misses in this design.


Soft pity provides a smoother experience than hard pity (no sudden "you got the legendary on attempt 100"); the player still feels luck involved but in a bounded way.


Genshin Impact uses soft pity starting at attempt 73 for 5-star characters; the rate increases by 6% per attempt up to the hard pity at 90.


## 22.7 Hybrid: pity-protected weighted streaks


Combine multiple techniques. E.g., XCOM's hit chance system has:


- Base probability (the displayed number).
- Streak adjustment (small boost for consecutive misses on lower difficulties).
- Pity timer (after N misses, guaranteed hit).


Each layer reduces the perceived randomness without changing the long-term hit rate.


## 22.8 The Bayesian / inverse-probability problem


Players often misinterpret probabilities. Sources of confusion:


- **"The 80% chance hit failed twice; the next one must be more likely."** Wrong (without streak adjustment). Independent draws don't adjust.
- **"This 1% drop has happened 50 times in a row, the streak must end."** Wrong (the gambler's fallacy). With independent draws, the 51st is still 1%.


Game designers can either (a) educate the player (rare and ineffective), or (b) shape the math to match expectation (the techniques above).


For PvP games where rigging would be unfair to one side, the math is usually transparent — competitive players accept variance. For PvE games where the player should feel rewarded, adjusted randomness is the norm.


## 22.9 The dungeon crawler's loot system


The dungeon crawler uses several randomness techniques:


- **Combat hit chances**: base probability with optional streak adjustment (configurable per difficulty).
- **Loot drops**: pity timer for rare items (after 50 normal enemies without a rare drop, next rare is guaranteed).
- **Boss loot**: bag draw from the boss's loot table to ensure variety across multiple boss kills.
- **Procedural rooms**: bag draw from room template categories to ensure dungeon variety.


The base probabilities are designed for the long-run average; the techniques shape the short-run experience to feel fair.


## 22.10 Boxed vs Built


Engines don't typically provide perceived-randomness systems out of the box — they're game-design decisions that vary per game. You build them yourself on top of the engine's PRNG.


The "Built" insight: knowing the techniques means recognizing when a game uses them. Hearthstone's pity timer, XCOM's hit-chance adjustment, Tetris's piece bag — once you see the patterns, you see them everywhere in games.


### Common Misconception


**"True randomness is more fair."** True randomness produces streaks that feel unfair. Adjusted randomness feels fairer to most players, even though the math is identical in expectation.


**"Players want to see displayed probabilities literally."** Some do (PvP competitive players). Many don't (PvE players want the experience to match displayed expectations).


**"Pity timers are cheating."** They're a design choice. Most modern games disclose them in their drop-rate listings (legally required in some jurisdictions for gacha games).


### When This Goes Wrong


1. **"Players complain my game is rigged."** True random with high-variance outcomes. Add streak adjustment or pity timers.


2. **"My pity timer makes drops predictable, ruining the surprise."** Soft pity (gradual probability increase) instead of hard pity. Or randomize the pity threshold (e.g., 40-60 instead of fixed 50).


3. **"My bag-draw RNG feels predictable to skilled players."** Tetris's 7-bag has this issue — skilled players plan around it. Either accept it as a feature or use a 14-bag (two cycles) for more variety.


## What Engines Do With This (Unreal first)


**Unreal**: no built-in perceived-randomness system; use `FRandomStream` for deterministic streams and build pity/bag/streak logic on top.


**Godot**: same — no built-in. Use `RandomNumberGenerator` and per-system state. Open-source examples and tutorials are widely available.


**Unity**: same — no built-in. Implement with `Random` or `System.Random` and per-system state.


In all three, this is gameplay code, not engine code. The patterns are universal across engines.


## 22.X Exercises


### Concept Check


**Q1.** Explain the XCOM hit-chance problem.


Hint
High-probability misses still happen; players perceive them as rigged.


**Answer:** With independent Bernoulli trials at 90% hit chance, each miss has 10% probability. Three misses in a row: 0.1% — rare but expected. Over many trials by many players, plenty of players experience the rare streak. They see only their own experience, not the millions of normal cases, and conclude the game is rigged.


The math is correct; the perception isn't. Game design addresses the perception, not the math.


**Q2.** What is a bag draw?


Hint
Sample without replacement, refill when empty.


**Answer:** Bag draw: maintain a "bag" of values; each draw removes a random value without replacement; when the bag is empty, refill and repeat.


Consequence: every $N$
Used in Tetris (7-bag), card games, encounter randomization.


**Q3.** What is a pity timer?


Hint
Guaranteed event after N failures.


**Answer:** A pity timer guarantees a rare event after some number of failures. E.g., a 1% drop rate with pity timer 100 means: after 100 attempts without a drop, the 101st is guaranteed.


Variants:


- **Hard pity**: guaranteed at threshold (Hearthstone-style).
- **Soft pity**: probability increases gradually after some threshold (Genshin-style).


Effect: protects players from extreme bad luck, at the cost of raising the effective drop rate slightly (or requiring the base rate to be lower).


### Application Problems


**Q1.** A game has 80% hit chance. What is the probability of missing 4 times in a row with independent trials? What if you implement weighted streak adjustment that increases the probability by 10% after each miss?


Hint
Independent: $0.2^4$

**Answer:**


- Independent: $0.2^4 = 0.0016$
Streak-adjusted (each miss bumps probability +10%):

Trial 1: 80% hit, 20% miss.
- Trial 2 (after miss): 90% hit, 10% miss.
- Trial 3 (after another miss): 100% hit, 0% miss.


So with the streak adjustment as described, you can miss at most 2 times in a row (the third is guaranteed). Probability of 2 misses in a row: $0.2 \cdot 0.1 = 0.02$
The streak adjustment dramatically reduces tail-end bad luck. Players feel the game is fair; long-run hit rate is still around 80% (slightly higher due to the guaranteed-hit edge case).


**Q2.** Implement a soft-pity timer for a 1% drop rate that starts boosting the rate at attempt 80 and reaches a guaranteed drop at attempt 100.


Hint
For attempts 80-99, linearly interpolate from 1% to 100%.


**Answer:**


```
class SoftPityDrop:
    def __init__(self, base=0.01, soft_pity=80, hard_pity=100):
        self.base = base
        self.soft_pity = soft_pity
        self.hard_pity = hard_pity
        self.attempts = 0
    def try_drop(self, rng):
        self.attempts += 1
        if self.attempts >= self.hard_pity:
            self.attempts = 0
            return True
        # Compute probability
        if self.attempts &#x3C; self.soft_pity:
            prob = self.base
        else:
            # Linear interpolation from base to 1.0 across [soft_pity, hard_pity)
            t = (self.attempts - self.soft_pity) / (self.hard_pity - self.soft_pity)
            prob = self.base + t * (1.0 - self.base)
        if rng.next_float() &#x3C; prob:
            self.attempts = 0
            return True
        return False
```


For attempts 1-79: base 1% probability.
For attempt 80: 1% (interpolation just starting).
For attempt 90: 50.5% (halfway through soft pity).
For attempt 99: $0.01 + (19/20) \cdot 0.99 \approx 95.05\%$
Effective drop rate over many trials: somewhat higher than 1% (because of the boosted-rate region). For the game's design, the base rate is set lower (say, 0.5%) to compensate for the soft pity, giving an effective rate close to 1% but with much smoother variance.


**Q3.** Why might a competitive PvP game *not* use streak adjustment, even though casual players prefer it?


Hint
Fairness in competitive contexts.


**Answer:** In a competitive PvP game (e.g., a card game or shooter), shaped randomness can give one player an "advantage" that doesn't reflect skill. If Player A has been losing rolls and the streak adjustment kicks in, Player A's next roll is more likely to succeed — through no skill of their own.


Competitive players (and tournament organizers) typically prefer transparent, unmodified randomness. The math is fair (equal expected value); the variance is accepted as part of the game. Shaped randomness would feel like the game is "deciding" outcomes based on history rather than letting skill plus luck determine the result.


Casual single-player or co-op games can shape randomness freely; competitive PvP usually doesn't. This is one of the cleanest examples of "the right amount of randomness depends on the social context."


### Think Deeper


**Q1.** Compare two approaches to combat: independent rolls (true random) and bag-drawn rolls (each enemy attack draws from a bag of "hit" and "miss" tokens). What are the consequences for game feel?


Hint
Independent: streaks possible. Bag: guaranteed eventual distribution.


**Discussion:**


**Independent rolls** (the classic approach):


- Player and AI both have a chance to hit/miss on each attack.
- Long-run averages match displayed probability.
- Short-run variance high; streaks happen.
- Feels "random" but sometimes "unfair."


**Bag-drawn rolls** (rare in games):


- Each character has a bag of hit/miss tokens; each attack draws and replaces from the bag (or draws without replacement and refills when empty).
- Long-run averages still match displayed probability.
- Short-run variance much lower; streaks limited by bag composition.
- Feels "fair" but introduces predictability — after seeing your last 10 attacks, you can predict the distribution of the next 10.


In practice, most games use independent rolls because:


- The displayed probability matches actual behavior (no "did I get a bonus from a miss streak?" confusion).
- Predictability would let optimizers exploit the system (always attack when the bag has more hit tokens).
- The math is simpler.


Games that use bag-drawn rolls explicitly market it as a feature (Slay the Spire's card draws, deckbuilder mechanics). For traditional combat RPGs, independent rolls with optional streak adjustment is standard.


**Q2.** A free-to-play game wants players to spend money on loot boxes. Should it use pity timers, and if so, how?


Hint
Player retention vs revenue. The decision is design + business.


**Discussion:** Pity timers serve two competing interests:


**Player retention**: pity timers protect players from extreme bad luck. Without them, a small percentage of players hit unlucky streaks, get frustrated, and quit. Pity timers cap this — every player gets the rare drop eventually.


**Monetization**: harder pity timers (cheaper) reduce the variance, which can reduce the gambling-like thrill that drives spending. Some players spend more chasing a 1% chance than they would chasing a 1% with pity at 100. The "near miss" psychology (seeing the next pull get close to a rare drop) drives engagement and spending.


The optimal pity timer balance:


- Hard pity at a threshold that protects worst-case players (a few months of play without the rare drop).
- Soft pity that introduces "near miss" mechanics — players can see their probability rising, feel they're "close," and pull more.
- Disclosed rates (legally required in many jurisdictions) provide transparency without removing the variance.


Genshin Impact's model: hard pity at 90, soft pity starting at 73, base rate 0.6%. Effective rate when including pity: ~1.6%. The numbers are designed by careful analysis of player behavior and spending patterns.


The deeper insight: the math of randomness is a tool. How it's applied depends on the game's design and business goals. For PvE single-player games, generous pity timers are reader-friendly. For competitive PvP, transparent independent rolls. For free-to-play monetization, calibrated soft pity. The math is the same; the configurations differ.


## Layer IV Recap — Decisions, Paths, and Randomness


**Pathfinding (Chs 18–20)**:


- Graph model: nodes (tiles, waypoints, polygon centers) + weighted edges = pathfinding problem.
- Dijkstra: single-source shortest paths with priority queue; $O((V+E)\log V)$
A* = Dijkstra + heuristic; admissibility guarantees optimality; consistency avoids re-opening closed nodes (Ch 19).
- Manhattan, Euclidean, octile heuristics for grid pathfinding (Ch 19).
- Navmesh: polygonal decomposition of walkable surface; A* on the polygon graph (Ch 20).
- Funnel algorithm: post-process polygon path → smooth waypoint path; $O(n)$
Hierarchical pathfinding for very large maps (Ch 19).


**Randomness (Chs 21–22)**:


- PRNGs: LCG (simplest), xorshift (fast bitwise), PCG (modern recommended), Mersenne Twister (popular but heavy) (Ch 21).
- Period, statistical quality, seeding, determinism for replays / lockstep (Ch 21).
- Perceived randomness ≠ true randomness; design techniques to bridge the gap (Ch 22):

Bag draws — guaranteed variety.
- Weighted streak adjustment — bumps probability after each miss.
- Pity timers (hard and soft) — guarantee rare events after N tries.


**Bug patterns to grep for**:


- "AI takes weird paths" → wrong heuristic (not admissible) or wrong edge weights (Ch 19).
- "Pathfinding is slow on large maps" → use hierarchical pathfinding or navmesh instead of tile grid (Ch 19-20).
- "NavMesh agent walks through walls" → navmesh wasn't regenerated after geometry changes (Ch 20).
- "Multiplayer game desyncs" → different PRNG state or non-deterministic decisions across clients (Ch 21).
- "Players complain my game is rigged" → true random with high variance; add streak adjustment or pity (Ch 22).
- "Loot box drops feel unrewarding" → no pity timer; add soft pity to bound tail-end bad luck (Ch 22).


**Reused later**:


- The determinism requirement from Ch 21 is foundational for Ch 23b (fixed timestep), Ch 26 (lockstep), and Ch 27b (rollback).
- The funnel algorithm's 2D pseudo-cross orientation tests carry forward as a generic "which side of a half-plane" primitive.
- The PRNG seed-management pattern from Ch 21 (per-system streams: combat vs cosmetic vs procedural) is the bookkeeping that makes Ch 27a's "client cosmetics differ but gameplay matches" work.


## Chapter Summary


True randomness (independent rolls) produces streaks that players perceive as "rigged" — the XCOM hit-chance problem. The math is correct; the perception isn't.


Game design shapes randomness to match perception:


- **Bag draws**: sample without replacement; guarantees variety, reduces streaks. Used in Tetris, card games.
- **Weighted streak adjustment**: probabilities increase after failures, reset on success. Used in XCOM-style games for lower difficulties.
- **Pity timers**: guaranteed rare event after N failures (hard pity) or gradual probability increase (soft pity). Used in Hearthstone, Genshin Impact, most gacha games.


Hybrid systems combine techniques for complex games (RPG loot, gacha pulls). Competitive PvP games typically avoid shaping (fairness through unmodified math); casual PvE games shape liberally.


The dungeon crawler uses several techniques: streak adjustment for combat (optional, difficulty-dependent), pity timers for rare loot, bag draws for boss loot variety.


Layer IV is complete. We have pathfinding (Dijkstra, A*, navmeshes) and randomness (PRNGs, perceived-randomness shaping). The dungeon crawler can have enemies that pathfind intelligently to the player, with combat that feels fair, and loot that feels rewarding.


Layer V is the final layer, covering time, physics, and networking. Chapters 23a-23b cover numerical integration and fixed timestep — the math behind game physics simulation. Chapter 24 covers interpolation between simulation ticks for smooth rendering. Chapter 25 turns to multiplayer: the lag problem and what hides behind "why did I get hit around the corner?" Chapters 26, 27a, 27b cover the three distinct multiplayer architectures: lockstep (RTS), client-prediction (FPS), rollback (fighting games).


**Next reading**: Jon Shafer (Civilization V lead designer), "The Right and the Wrong of Randomness" talks; plus Hearthstone's public drop-rate disclosures and the Genshin Impact pity-timer breakdown documents for production-game randomness design.


---

© Socratopia — socratopia.app← PreviousThe Math of Pseudo-Randomness — LCGs, xorshift, and PCGNext →Chapter 23a: Numerical Integration for Game Physics — Forward Euler, Semi-Implicit Euler, Verlet, RK4•*Competitive PvP usually leaves the math untouched while casual PvE shapes randomness liberally — that design rule of thumb is honestly worth more than any of the formulas in this chapter. Where does your own project actually sit on that spectrum?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 23a: Numerical Integration for Game Physics — Forward Euler, Semi-Implicit Euler, Verlet, RK4


The position-update equation from Chapter 1, $\mathbf{p}_{t+1} = \mathbf{p}_t + \Delta t \cdot \mathbf{v}_t$
This chapter covers the four numerical integrators that show up in games: forward Euler (simple but blows up), semi-implicit Euler (the workhorse), Verlet (used in position-based dynamics), and RK4 (high quality, rarely used in games). Each has a place; the choice depends on stability, accuracy, and computational cost requirements.


The math here is real numerical analysis. Chapter 23b uses these stability results to derive the requirement that game physics must use a fixed timestep — not a slogan but a mathematical necessity.


## 23a.1 The differential equation of motion


Newton's second law: $\mathbf{F} = m \ddot{\mathbf{p}}$
Equivalently, two first-order ODEs:


$\dot{\mathbf{p}} = \mathbf{v}$ is the spring's natural frequency — but even below this threshold, forward Euler *injects energy* into the spring. The simulation doesn't explode immediately, but the amplitude grows every cycle until eventually it does.

---

# Chapter 23b: Fixed-Timestep vs Variable-Timestep Simulation — Why Determinism Plus Stability Forces Fixed Timestep


Many games run their main loop at variable rates: each frame can take different amounts of time (depending on rendering load, GC pauses, OS scheduling), and the physics integration uses `dt = frame_duration` so the simulation "runs at real time." This is intuitive but it's also a recipe for broken physics, broken replays, and broken networking.


The mathematical answer: physics simulation should use a **fixed timestep** — a constant $\Delta t$
This chapter derives both. The conclusion is unambiguous: every modern game engine uses fixed timestep for physics, and you should too.


## 23b.1 The stability argument


Recall from Chapter 23a §23a.3: semi-implicit Euler is stable for systems with frequency $\omega$
In a real game, the maximum stable $\Delta t$
Now consider variable timestep: the game runs at 60 FPS most of the time ($\Delta t = 0.0167$
The result: that one frame's physics integration is unstable. Energy is injected; springs explode; the simulation diverges. The visual effect: a jump arc "flies off into space," a stack of physics objects "jitters violently," or a character "rockets through the floor."


Even if you don't notice the explosion immediately, the simulation has been perturbed in ways that don't recover. The character's velocity now has a spurious component; the contact constraints are violated; subsequent physics steps don't return to clean state.


**Conclusion**: variable timestep can cross the stability bound; the simulation can blow up. Fixed timestep with $\Delta t &#x3C; \Delta t_{\max}$
## 23b.2 The determinism argument


Even if variable timestep didn't blow up the simulation, it would still be problematic for determinism. With variable $\Delta t$
Consequences:


- **Replays don't reproduce**: a recorded replay needs to run at the same frame rate as the original to produce the same physics.
- **Lockstep multiplayer fails**: clients running at different frame rates have different simulations, even with the same inputs.
- **Speedruns can't be verified**: subtle differences in frame rate affect the simulation.
- **Debugging is harder**: "it only happens at this frame rate" bugs.


Fixed timestep eliminates all of these: with constant $\Delta t$
## 23b.3 The fixed-timestep accumulator pattern


Render rate is variable (60-240 Hz, depending on display). Physics simulation must be fixed (say, 60 Hz). How to reconcile?


The standard pattern: an **accumulator** that tracks "how much real time has elapsed since the last physics step":


```
const PHYSICS_DT = 1.0 / 60.0  # fixed 60 Hz simulation
accumulator = 0
prev_state = current_state
while game_running:
    frame_duration = compute_actual_frame_duration()
    accumulator += frame_duration
    while accumulator >= PHYSICS_DT:
        prev_state = current_state
        current_state = physics_step(current_state, PHYSICS_DT)
        accumulator -= PHYSICS_DT
    alpha = accumulator / PHYSICS_DT  # how far between prev and current
    render_state = interpolate(prev_state, current_state, alpha)
    render(render_state)
```


The accumulator collects "leftover" time from each frame. When the accumulator exceeds the fixed timestep, run a physics step. Multiple physics steps can happen per render frame (when the frame is long); zero physics steps can happen (when the frame is short).


The interpolation (Chapter 24) renders a smooth visual between the previous and current physics states, using the fractional time `alpha`. This gives smooth rendering even though physics is discrete-stepped.


The pattern is the standard architecture for game physics. Originally articulated by Glenn Fiedler in his Gaffer-on-Games articles (Fix Your Timestep!), but the underlying math is older and well-known in numerical simulation.


## 23b.4 The spiral of death


A subtle problem with naive fixed-timestep: if the physics simulation itself is slow (say, takes 30 ms per step), and the engine tries to catch up by running multiple physics steps per render frame, you can enter a "spiral of death" where:


1. Frame 1: 30 ms render time. Accumulator gets +30 ms. Physics step costs 30 ms (it's slow). Net: 0 ms saved.
2. Frame 2: 60 ms total (30 render + 30 physics). Accumulator now has 60 ms; two physics steps needed = 60 ms more. Frame: 90 ms.
3. Frame 3: 90 ms total. Accumulator at 90 ms; three steps... etc.


The accumulator grows; the game never catches up; frame rate spirals to zero.


**Fix**: cap the accumulator. If it exceeds some threshold (say, 250 ms), discard the excess:


```
accumulator += frame_duration
if accumulator > MAX_ACCUMULATOR:
    accumulator = MAX_ACCUMULATOR  # skip the rest; better to be slow than dead
```


The game falls behind real-time temporarily but doesn't lock up. The player experiences slow-motion physics during the slow period; recovers when the frame rate returns.


Production code includes this cap. Without it, a slow PC can suffer catastrophic frame drops on physics-heavy scenes.


## 23b.5 Sub-tick remainder and the interpolation


The accumulator's residual after physics steps tells us how far we are into the next tick:


$\alpha = \frac{\text{accumulator}}{\Delta t_{\text{physics}}}$← PreviousChapter 23a: Numerical Integration for Game Physics — Forward Euler, Semi-Implicit Euler, Verlet, RK4Next →Interpolation Between Ticks — Rendering Smoothly Above the Simulation Rate•*Want to map the accumulator pattern at the end onto Unity's FixedUpdate or Godot's physics_process callback, and see exactly how each engine actually wires the cap that prevents the spiral of death from running away?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 24: Interpolation Between Ticks — Rendering Smoothly Above the Simulation Rate


Fixed-timestep physics (Chapter 23b) produces game state at discrete instants — every 16.67 ms at 60 Hz. The display, especially modern high-refresh displays (120 Hz, 144 Hz, 240 Hz), updates more often than physics ticks. Naively showing the same physics state for multiple render frames produces stutter; jumping suddenly to the next physics state produces visible discontinuity. The fix is **interpolation between ticks**: render objects at a position interpolated between their previous-tick and current-tick states, based on how far into the next physics step we are.


This chapter covers the interpolation math, the implementation pattern, and the special cases (rotations, network entities, particles). After this, the dungeon crawler's rendering looks smooth at any frame rate, regardless of physics rate.


## 24.1 The setup


From Chapter 23b's accumulator:


```
const PHYSICS_DT = 1.0 / 60.0
accumulator = 0
prev_physics_state = current_physics_state
while game_running:
    frame_duration = compute_actual_frame_duration()
    accumulator += frame_duration
    while accumulator >= PHYSICS_DT:
        prev_physics_state = deepcopy(current_physics_state)
        current_physics_state = physics_step(current_physics_state, PHYSICS_DT)
        accumulator -= PHYSICS_DT
    alpha = accumulator / PHYSICS_DT
    render_state = interpolate(prev_physics_state, current_physics_state, alpha)
    render(render_state)
```


The variable `alpha` is in $[0, 1)$


For each visible object, interpolate its rendering state using $\alpha$
$\text{state}_{\text{render}} = \text{lerp}(\text{prev}, \text{current}, \alpha) = (1 - \alpha) \cdot \text{prev} + \alpha \cdot \text{current}$← PreviousChapter 23b: Fixed-Timestep vs Variable-Timestep Simulation — Why Determinism Plus Stability Forces Fixed TimestepNext →The Lag Problem — What Math Hides Behind "Why Did I Get Hit Around the Corner?"•*The ending calls fixed timestep plus interpolation the architecture of every modern game's main loop — want to dig into the specific networked or direction-changing cases where extrapolation actually bites back hard?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 25: The Lag Problem — What Math Hides Behind "Why Did I Get Hit Around the Corner?"


A multiplayer game running on multiple machines connected by the internet has a fundamental problem: the speed of light is finite. A packet from London to Tokyo takes ~150 ms one way. Even within a single continent, 30-80 ms one-way is typical. Round trips are double. This latency, combined with the processing time at each end, means clients always see the world's authoritative state with some delay — and what they see on their screen is a few hundred milliseconds behind reality.


This is the **lag problem**. It manifests in every multiplayer game with infamous specifics: shots that connect even though you visually dodged ("hit around the corner"), characters that pop into existence late ("ghost players"), apparent invulnerability frames where you're already dead ("zombie kills"). All are consequences of the network architecture trying to reconcile distant machines.


This chapter quantifies the latency components and frames the problem. Chapters 26, 27a, and 27b cover the three strategies for handling lag — each suited to a different game genre.


## 25.1 Latency components


Network latency between two computers consists of:


1. **Propagation delay**: time for light to travel through the cable. Light in fiber: ~200,000 km/s (slower than vacuum). London to Tokyo: 9500 km / 200,000 = 47.5 ms. This is the floor — no protocol can beat it.
2. **Routing delay**: time at each router between the endpoints. Each hop adds a few ms. Real routes have 5-20 hops; total 20-100 ms.
3. **Queuing delay**: time waiting at congested routers (variable, can spike under load).
4. **Endpoint processing delay**: time for the packet to be received, decoded, processed, and acted on at each end.


Total **one-way** delay: typically 30-150 ms in good conditions, up to seconds under congestion. The ~150 ms London–Tokyo figure from the chapter opener decomposes as ~47 ms propagation (the physical floor) plus ~100 ms of routing, queuing, and endpoint processing — propagation is rarely the dominant term on long-haul routes.


Round-trip time (RTT): $2 \times$
For a player on a server in another continent: 100-200 ms RTT is common. For a player on a local server: 5-50 ms RTT.


## 25.2 The basic lag chain


Player presses a button. What happens, time-wise?


1. **Input registered locally**: typically a few ms (USB poll, keyboard scan).
2. **Input sent to server**: client packet uplink. Half of RTT, plus packet send overhead.
3. **Server processes input**: depends on server tick rate. Up to one tick of waiting (e.g., 16.67 ms at 60 Hz).
4. **Server updates authoritative state**: applies the input, advances the simulation.
5. **Server sends state update to client**: server packet downlink. Half of RTT.
6. **Client receives state**: another tick of waiting (next frame).
7. **Client renders the new state**: ~10-20 ms render+display.


Total: typically 100-300 ms from "press button" to "see result." For a 100 ms RTT game, that's roughly 130-200 ms input-to-visual lag.


The player perceives this as "the game feels sluggish." Below 50 ms RTT, most players don't notice. 100-200 ms RTT, gameplay is acceptable for most genres but noticeable. 300+ ms RTT, action games feel broken; turn-based games are fine.


## 25.3 The "hit around the corner" specific


A classic FPS scenario:


- Time 0 ms: Player A and Player B both see Player A behind a wall, safe.
- Time 0 ms: Player B fires at Player A's last visible position (just outside the corner). Player B sees the shot miss (Player A appears to be hidden).
- Time 50 ms (after one-way latency): server receives the shot. Server's authoritative state says Player A was at the corner 50 ms ago — exactly where Player B aimed. Hit!
- Time 100 ms (after the other one-way latency): Player A receives the hit notification. Player A, who had been visually safe for 100 ms, suddenly takes damage.


From Player A's perspective: "I was already around the corner; how did I get hit?"


The answer: the server's authoritative version of "around the corner" was 50-100 ms ago, not now. The shot was fired at the version of Player A that existed at that time. The hit is consistent with the past server state, not Player A's current visual state.


This is **lag compensation**: the server "rewinds" to the time the shot was fired and checks the hit against that historical state. Without lag compensation, fast-moving targets in laggy connections would be impossible to hit at all. With lag compensation, they can be hit retrospectively — at the cost of the "hit around the corner" feeling.


## 25.4 Three strategies for managing lag


Different game genres handle lag differently:


**1. Lockstep simulation** (Chapter 26): every client runs the same simulation in parallel. The clients exchange only inputs (small data); each client applies the inputs and advances the simulation. In its purest form there is no central authority — all clients are equally authoritative. (Many shipping RTS engines then bolt anti-cheat on top by having a server validate state hashes; see §26.6 for the per-tick state-hash mechanism and §26.8 for how engines surface it.)


- Pro: very efficient bandwidth (just inputs); guaranteed consistency.
- Con: input latency is gated by the slowest player (everyone waits for everyone's inputs).
- Best for: RTS (StarCraft, Age of Empires) — many units, infrequent inputs, can tolerate slight input delay.


**2. Client prediction with server reconciliation** (Chapter 27a): client locally predicts the effect of its inputs (zero-latency local response), then reconciles when the server's authoritative state arrives.


- Pro: zero local input lag; client feels responsive.
- Con: when prediction is wrong, snaps to authoritative state ("rubber-banding"); complex implementation.
- Best for: FPS (Counter-Strike, Overwatch, modern shooters), most action games.


**3. Rollback netcode** (Chapter 27b): clients optimistically predict opponents' inputs and simulate forward; when actual inputs arrive, roll back the simulation and replay forward with the correct inputs.


- Pro: very low effective input latency; precise frame-level accuracy.
- Con: requires deterministic simulation; state serialization is mandatory; computationally heavy.
- Best for: fighting games (Street Fighter, Guilty Gear, Killer Instinct), some platformers.


Each architecture solves the lag problem differently. The choice depends on the game's design constraints:


- How latency-sensitive is the gameplay?
- How many players?
- How large is the game state?
- How predictable is opponent behavior?


## 25.5 The dungeon-crawler's networking choice


The dungeon crawler is a co-op action game with 2-4 players. The right choice: **client prediction with reconciliation** (Chapter 27a's FPS architecture).


Reasoning:


- Players need responsive controls (action game).
- 2-4 players — small enough for the prediction model's bandwidth.
- Co-op (not competitive) — players aren't trying to exploit each other; smoothing tradeoffs are acceptable.
- Server-authoritative — prevents cheating; client predictions are confirmed by the server.


Lockstep (Chapter 26) would feel sluggish for action gameplay. Rollback (Chapter 27b) is overkill for 4-player co-op (designed for 2-player precision). FPS-style client-prediction is right.


The dungeon-crawler chapters 26 and 27b are comparative case studies — "what would change if we were making an RTS or a fighting game?" They're educational, not applied to the dungeon-crawler.


## 25.6 Boxed vs Built


Engines provide networking abstractions:


- **Unity**: Netcode for GameObjects (formerly MLAPI), Mirror, Photon. Various architectures supported.
- **Unreal**: built-in networking (replication system). Server-authoritative client prediction is the default for character movement.
- **Godot**: built-in MultiplayerAPI and high-level networking nodes. Configurable architectures.


The "Built" insight: each architecture has math at its core. Lockstep needs deterministic simulation + input synchronization. Client prediction needs server reconciliation + state serialization. Rollback needs state restoration + replay. Engines provide the framework; you configure for your game's needs.


### Common Misconception


**"Latency is just a network speed issue."** No — latency has fundamental physical limits (speed of light) and processing delays. Even with perfect networks, 50-200 ms RTT is unavoidable for transcontinental connections.


**"Lag compensation is unfair."** It's necessary for playable multiplayer. Without it, fast-moving targets in laggy connections couldn't be hit. The "unfair-feeling" hits-around-corner are the visible cost of making the game work at all.


**"All multiplayer games use the same architecture."** Different genres use different architectures because they have different priorities. FPS wants client-side prediction; fighting games want rollback; RTS wants lockstep.


### When This Goes Wrong


1. **"Players complain about hit-registration."** Lag compensation parameters need tuning. Aggressive compensation = more "hit around corner" issues; conservative compensation = more "I hit them but no damage."


2. **"Multiplayer feels sluggish even with good ping."** Engine's prediction isn't enabled or isn't configured correctly. Check the netcode settings.


3. **"Players desync in lockstep games."** Deterministic simulation isn't actually deterministic. Identify and fix non-deterministic operations.


## What Engines Do With This (Unreal first)


**Unreal**: built-in replication system with server-authoritative client prediction. Replicated variables update across clients with various reliability/ordering options. CharacterMovementComponent has built-in prediction and reconciliation.


**Unity**: Netcode for GameObjects (current), Mirror (popular third-party), Photon (commercial). Each implements client-prediction architectures with varying levels of automation.


**Godot 4**: built-in MultiplayerAPI with RPCs and synchronized properties. Architecture-agnostic; you choose the model.


In all three, the architecture is a project-level decision. The math we'll cover in chapters 26-27b is what's running inside these systems.


## 25.X Exercises


### Concept Check


**Q1.** What are the components of network latency?


Hint
Propagation, routing, queuing, processing.


**Answer:**


- **Propagation delay**: light speed through cable. ~47 ms for London-Tokyo.
- **Routing delay**: time at each router hop. ~1-10 ms per hop; 5-20 hops typical.
- **Queuing delay**: variable, depends on congestion.
- **Endpoint processing delay**: time at sender and receiver to handle the packet.


Total one-way: typically 30-150 ms for good intercontinental connections.


**Q2.** Why does the "hit around the corner" problem occur?


Hint
Lag compensation rewinds the server state.


**Answer:** When Player B fires a shot, the server receives the input some time later. The server's "current" state at the time of the shot is in the past from Player A's perspective. Lag compensation rewinds Player A's position to the time of the shot — which was when Player A was still visible. The shot hits at that historical position.


Player A, who has moved to safety in real-time, suddenly takes damage for a position they were at 100-200 ms ago. From Player A's view: "I'm safe behind cover, how did I get hit?"


The alternative (no lag compensation) would make all moving targets nearly impossible to hit in laggy connections. The trade-off favors lag compensation despite the perception cost.


**Q3.** Why might different game genres use different multiplayer architectures?


Hint
Different priorities: latency tolerance, player count, state size.


**Answer:**


- **RTS**: many units, infrequent inputs, moderate latency tolerance. Lockstep is bandwidth-efficient and deterministic.
- **FPS**: responsive controls critical, dozens of players possible, server authority needed for anti-cheat. Client prediction + server reconciliation.
- **Fighting games**: frame-perfect inputs, two players, very latency-sensitive. Rollback netcode for minimum effective lag.
- **MMORPGs**: high player counts, interest management, eventual consistency. Server-authoritative with relaxed update rates.


Each architecture trades off latency, bandwidth, fairness, and complexity differently. The "right" choice depends on the game's specific constraints.


### Application Problems


**Q1.** A player has 100 ms RTT to the server. The server runs at 60 Hz. Estimate the input-to-screen lag.


Hint
Half RTT to server + 1 tick processing + half RTT back + 1 render frame.


**Answer:**


- Input to server: 50 ms (half RTT).
- Server processing: up to 16.67 ms (one tick).
- Server to client: 50 ms.
- Client render: up to 16.67 ms.


Total: approximately 50 + 16 + 50 + 16 = 132 ms. Plus a few ms for input registration and display refresh.


With client-side prediction (Chapter 27a), the local response is immediate (the client doesn't wait for the server). Other players' actions still have the ~132 ms latency.


**Q2.** Why is rollback netcode well-suited to fighting games but not to RTS games?


Hint
Game state size and the cost of rollback.


**Answer:** Rollback requires:


- Saving the simulation state every frame.
- When inputs arrive late, restoring state from N frames ago and replaying forward.


For fighting games (2 players, small state — character positions, hitboxes, animation states), rollback is cheap: save state is small; replay is fast. Plus, fighting games are extremely latency-sensitive (frame-perfect inputs matter), making the rollback investment worthwhile.


For RTS games (8 players, hundreds of units, complex AI state), rollback is prohibitive: save state is huge; replay over many frames is computationally heavy. Plus, RTS gameplay tolerates moderate latency — lockstep's input-only model is more efficient.


The architecture choice follows from the game's state size and latency requirements. Each genre has converged on its dominant architecture for sound reasons.


**Q3** *(forward-looking — sketches material covered in Chapters 26, 27a, 27b; revisit after reading them if the answer here feels thin)*. A player has a sudden spike to 500 ms RTT. What happens to the gameplay experience under each of the three architectures?


Hint
Lockstep waits for all players; prediction allows the spiking player to feel responsive locally but other players see them lag; rollback's predictions diverge more.


**Answer:**


- **Lockstep**: the entire simulation slows down to match the slowest player. Everyone waits 250 ms (half RTT) for the spiking player's inputs to arrive. Game appears to "hang" until the player recovers.
- **Client prediction**: the spiking player's local game feels normal (their inputs are predicted locally). Other players see the spiking player as "rubber-banding" — predicted positions drifting from authoritative, snapping back when updates arrive. The spiking player's actions are delayed in the world from others' perspective.
- **Rollback**: the spiking player's character is mispredicted by others. When the actual inputs arrive 500 ms late, the simulation rolls back 30 frames (at 60 Hz) and replays forward. The spiking player might see their character "ghost" — actions that the others predicted incorrectly are now replayed correctly. Visually disorienting.


In all three, the experience degrades during the spike. Lockstep degrades everyone equally. Prediction degrades only the spiking player's appearance to others. Rollback creates "ghost" visual artifacts for everyone.


Different trade-offs; different genres tolerate different degradations.


### Think Deeper


**Q1.** Why is "server authority" important in multiplayer games beyond just lag handling?


Hint
Anti-cheat.


**Discussion:** Server authority means the server is the source of truth; client states are predictions or visual approximations that must conform to server state.


**Anti-cheat benefits**:


- Client cannot fabricate inputs (e.g., "I scored 1000 kills") — server validates inputs.
- Client cannot reveal hidden state (e.g., wall hacks) — server doesn't send state the client shouldn't see.
- Client cannot modify game outcomes — only the server's state matters for scoring, item awards, etc.


Without server authority, peer-to-peer games (often used in older RTS or fighting games) require all clients to trust each other. Any client could cheat by modifying its local state — and others would have no way to verify or override.


The lockstep architecture is technically peer-to-peer (no central server), and historically had cheating problems. Modern RTS games either use server-validated lockstep (a server checks for desyncs and adjudicates) or move to client-server.


For modern FPS / RTS / MMO genres, server authority is required for anti-cheat. The networking architecture must support server validation of client inputs.


**Q2.** Modern games often use multiple network protocols (TCP for guaranteed delivery, UDP for low latency). When to use each in a game's multiplayer architecture?


Hint
TCP retransmits dropped packets; UDP doesn't. What can tolerate dropped packets?


**Discussion:** TCP guarantees that bytes sent are received in order, retransmitting lost packets. This makes it reliable but variable-latency: a single lost packet causes head-of-line blocking, delaying all subsequent data until the lost packet is resent.


UDP sends packets without retransmission; if a packet is lost, it's gone. Low latency but unreliable.


For game multiplayer:


- **Game state updates (positions, actions)**: UDP is preferred. A lost update is no problem; the next one will arrive shortly. Old data is useless; new data trumps it. Latency must be low.
- **Chat messages, item transfers, login**: TCP is preferred. Reliability matters; latency is secondary.
- **Voice chat**: UDP with custom retransmission (lost audio is dropped; can't wait).


Modern games typically use UDP for the real-time game state, with a custom protocol layered on top for selective reliability (some packets retransmitted, others not). This is what HTTP/3 (QUIC) and game-specific protocols like Snapshots provide.


The architectural lesson: protocols are tools; use the right one for the data's needs. Real-time vs reliable is a fundamental trade-off.


## Chapter Summary


Multiplayer games face the lag problem: the speed of light is finite, and clients always see authoritative state with some delay. Latency has multiple components (propagation, routing, queuing, processing), totaling 30-300 ms in typical conditions.


The "hit around the corner" problem is a specific manifestation: lag compensation rewinds the server state to the time of a player's action, hitting "old" positions of opponents. Necessary for playable multiplayer; visually disorienting.


Three architectures handle lag:


- **Lockstep** (Chapter 26): everyone runs the same simulation; exchange inputs only. Best for RTS.
- **Client prediction** (Chapter 27a): local response immediate; server reconciles. Best for FPS / action.
- **Rollback** (Chapter 27b): predict, replay when corrections arrive. Best for fighting games.


The dungeon crawler uses client prediction (Chapter 27a's architecture) for its 2-4 player co-op gameplay. Lockstep and rollback are studied as comparative case studies for understanding the trade-offs.


Chapter 26 dives into lockstep simulation: how StarCraft and similar RTS games keep many players in sync with minimal bandwidth. The architecture is elegant but has strong constraints (determinism, input gating).


**Next reading**: Glenn Fiedler, "Networking for Game Programmers" series (gafferongames.com/categories/game-networking/) — the systematic walkthrough of every multiplayer architecture's trade-offs, from UDP basics through snapshot interpolation.


---

© Socratopia — socratopia.app← PreviousInterpolation Between Ticks — Rendering Smoothly Above the Simulation RateNext →Lockstep as the RTS Gold Standard — Deterministic Simulation Plus Input Synchronization•*The ending commits the dungeon crawler to client prediction — want to keep going on the UDP versus TCP trade-off, and what selective reliability layered on top actually buys you, before we move on?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 26: Lockstep as the RTS Gold Standard — Deterministic Simulation Plus Input Synchronization


How does StarCraft synchronize 8 players controlling hundreds of units each, over the internet, in real-time? The answer is **lockstep**: every client runs the exact same simulation in parallel, and the only network traffic is each player's inputs. The simulation is deterministic; identical inputs produce identical outputs; the clients stay in perfect sync without ever sending world state.


Lockstep is the elegant, bandwidth-efficient architecture used by classic RTS games (StarCraft, Age of Empires, Warcraft III, Total War series). It scales to many players and many units without bandwidth explosion. The cost: a few strong constraints — deterministic simulation, input-gated advancement, and limited tolerance for player latency.


This chapter covers the lockstep architecture, its constraints, and its sweet spot (RTS games). It also serves as a comparative case study for the dungeon crawler — explicitly *not* the architecture we're using, but instructive for understanding the trade-off space.


## 26.1 The lockstep insight


The naive approach to multiplayer: send the world state from server to clients each tick. Bandwidth cost: $O(\text{world\_size}) \times \text{tick\_rate}$
The lockstep insight: don't send world state. Send only inputs. The world state can be computed by each client from the inputs, provided the simulation is deterministic.


Each tick, every client:


1. Collects its own player's input for the current tick.
2. Sends that input to all other clients (or to a central server, which forwards).
3. Waits to receive inputs from all other players for the current tick.
4. Applies all players' inputs simultaneously to the simulation.
5. Advances the simulation deterministically by one tick.


Bandwidth cost: $O(\text{number\_of\_players}) \times \text{tick\_rate}$
## 26.2 Determinism is a network primitive


Lockstep requires the simulation to be deterministic: identical inputs across all clients produce identical outputs. Without this, the clients' simulations diverge — one client sees units in different positions than another — and the game becomes inconsistent.


Determinism requires:


- **Same PRNG with same seed** (Chapter 21): all clients use the same random number generator with identical seeds. Otherwise, "10% drop chance" might trigger on one client and not on another.
- **Same integration with same timestep** (Chapter 23b): fixed timestep, same floating-point behavior.
- **No platform-specific operations**: avoid OS-dependent randomness (system time), platform-dependent floating-point (x86 vs ARM), thread-scheduling-dependent ordering.
- **Deterministic data structures**: iteration order over hash maps must be the same across clients (or use ordered containers).


For some RTS games, full floating-point determinism is impractical (different CPUs produce slightly different FP results). The solution: use fixed-point integer math for the simulation, with floating-point only for rendering. StarCraft uses fixed-point integer math for its lockstep simulation; Age of Empires II HD maintains floating-point determinism via strict compiler flags (`/fp:strict`, `-ffast-math` disabled), avoiding SIMD where it differs across CPUs, and per-platform testing. Modern Total War sits in the same FP-strict camp. Different lockstep games make different choices — the fixed-vs-floating decision is independent of "is this game old."


Determinism is hard. It's the main reason lockstep doesn't scale to cross-platform multiplayer (PC vs mobile, for example, with different FPUs).


## 26.3 The lockstep loop


The loop below uses one parameter — `INPUT_DELAY` — that needs introducing first. Because round-trip times exceed one tick, a lockstep simulation can't apply inputs in the same tick they're entered; instead, every input is scheduled for a tick `INPUT_DELAY` ticks in the future, giving the network time to deliver it to every client. Typical RTS values are 2-3 ticks at 30 Hz (roughly 70-100 ms of guaranteed buffer). The local player therefore feels `INPUT_DELAY` ticks of input lag — visible but acceptable for RTS, intolerable for fighting games. With that in mind:


```
const TICK_RATE = 30  # often 20-30 Hz for RTS, lower than action games
const FIXED_DT   = 1.0 / TICK_RATE  # seconds per tick, passed to simulation_step
const INPUT_DELAY = 2  # ticks of input buffering (every input scheduled for tick + 2)

simulation_state = initial_state(match_seed)
tick = 0
input_buffer = {}  # tick -> {player_id -> input}

while game_running:
    wait_for_inputs(tick + INPUT_DELAY, all_player_ids)
    inputs_for_this_tick = input_buffer[tick + INPUT_DELAY]
    simulation_state = simulation_step(simulation_state, inputs_for_this_tick, FIXED_DT)
    render(simulation_state)  # interpolated
    tick += 1

    # Concurrently: read local input, send to all
    local_input = read_local_input()
    broadcast_input(player_id, tick + INPUT_DELAY, local_input)
```


Two key mechanisms:


**Input delay (recap)**: the local player presses a button at tick 100; the input is sent to all clients to be applied at tick 102 (assuming delay = 2). The 2 ticks (~67 ms at 30 Hz) is the network's budget for propagation. This is the same `INPUT_DELAY` introduced above; the loop's behavior is just its concrete consequence.


**Wait for all**: the simulation can't advance until all players' inputs for the next tick have arrived. The slowest player's connection determines the simulation's pace. If one player has a 200 ms RTT, everyone waits.


This is why lockstep RTS games show "Waiting for [player X]..." dialogs when one player's connection lags. The entire match pauses for everyone.


## 26.4 Lag profile and the sweet spot


Lockstep's lag is determined by:


1. **Input delay** (constant tick count, by design): typical 2-6 ticks at 20-30 Hz = 67-300 ms.
2. **Slowest player's RTT** (variable): if any player has a high-RTT spike, everyone waits.


For local-network or low-latency play (8 players on LAN, RTT &#x3C; 20 ms): input delay 2 ticks; total ~70 ms input lag. Tolerable for RTS.


For global play (8 players across continents, worst-case RTT 200 ms): input delay must be set to cover the slowest, maybe 6 ticks = 200 ms. Combined with slowest-player-waits, effective lag ~250-400 ms. Playable for RTS but painful.


Sweet spot:


- **RTS gameplay** (StarCraft, Age of Empires): commands are infrequent (a few per second), individual units are controllable but moves take seconds to execute. Input lag of 70-200 ms is invisible.
- **Card games, turn-based**: lockstep is trivial (no real-time concerns).
- **Multiplayer simulation** (Factorio, Dwarf Fortress multiplayer): bandwidth efficiency matters more than latency.


NOT suited for:


- **Action games**: 70+ ms input lag breaks the "feels responsive" requirement.
- **Fighting games**: frame-perfect inputs are impossible with input delay.
- **Cross-platform**: determinism across PC/mobile/console is impractical.


## 26.5 Bandwidth scaling


Lockstep's bandwidth scales with player count, not world complexity:


- 8 players × 30 Hz × ~50 bytes per input = ~12 KB/s per client.
- For 1000 units controlled by these 8 players: same 12 KB/s.
- For 10,000 units: same 12 KB/s.


Compare to server-authoritative architecture: bandwidth scales with the number of objects whose state needs updating.


For massive RTS battles (Total War's thousands of units), this bandwidth scaling is what makes the game possible at all. Without lockstep, no internet connection of the late 1990s / early 2000s could have supported such play.


## 26.6 The desync problem


When the simulations diverge — one client computes a slightly different state than another — the game is in an inconsistent state. Future inputs make less sense (Player A targets a unit that doesn't exist on Player B's client).


Detection: periodically (every few hundred ticks), each client computes a hash/checksum of its game state and sends to others. If they don't match, desync.


Resolution: most games either pause and try to resync (rarely successful) or end the match with an error. Detecting and resyncing in lockstep games is famously difficult.


The practical fix: prevent desync by very strict determinism. Don't change PRNG state during rendering. Don't read system time during simulation. Avoid floating-point on systems where FP differs across CPUs. Test exhaustively across all supported platforms.


For modern lockstep RTS games, the desync rate is typically 0.1-1% of matches — small but non-zero. Players see "you have been desynced" and the match ends. The cost of lockstep's elegance.


## 26.7 The dungeon-crawler isn't lockstep


Why not lockstep for the dungeon crawler?


- **Action gameplay**: dungeon-crawler combat is reaction-driven; 70+ ms input lag is too much.
- **Server authority for anti-cheat**: lockstep is peer-to-peer; clients can cheat by modifying state.
- **Few units per player**: 1-4 player co-op with simple character controls doesn't benefit from lockstep's per-unit bandwidth efficiency.


Lockstep is studied here as a comparative case — to understand why FPS-style client prediction (Chapter 27a) is the right choice for the dungeon crawler, by contrast.


## 26.8 Boxed vs Built


Lockstep is rarely a built-in engine feature. It requires careful application architecture (deterministic simulation, fixed timestep, no platform-dependent operations). Engines provide the building blocks (deterministic PRNG, fixed-update callback, networking RPCs); you assemble lockstep on top.


Some RTS-focused tools and middleware specialize in lockstep:


- **Photon Quantum**: dedicated deterministic engine for lockstep games.
- **GGPO** (originally fighting-game rollback, also supports lockstep): provides the synchronization framework.
- **Unity's NetCode for ECS**: supports deterministic simulation.


For dedicated RTS development, these specialized tools are common. For general-purpose engines, lockstep is a project-level architecture choice.


### Common Misconception


**"Lockstep is old and obsolete."** It's still the dominant architecture for RTS games. The constraints haven't changed; the trade-offs still favor lockstep for that genre.


**"Lockstep is peer-to-peer; you can cheat."** True for classic lockstep. Modern variants add server validation: clients run lockstep amongst themselves, but a server periodically checks state hashes for anti-cheat.


**"Lockstep doesn't work with floating-point."** It works if you're careful (compile flags, platform restrictions). Many modern lockstep games use floating-point with strict-FP modes. Fixed-point is the safer choice for cross-platform.


### When This Goes Wrong


1. **"Players desync mid-match."** Non-deterministic operation slipped in. Audit the simulation code for system-time reads, non-deterministic data structures, or platform-dependent FP.


2. **"Input lag is unacceptable."** Lockstep isn't suitable for your genre. Use client prediction or rollback.


3. **"One slow player kills the match for everyone."** Inherent to lockstep. Either accept it (RTS players are used to it) or use a different architecture.


## What Engines Do With This (Godot first)


**Godot 4**: doesn't have built-in lockstep, but the multiplayer API and deterministic PRNG (RandomNumberGenerator) provide building blocks. Implement lockstep in application code.


**Unity**: Photon Quantum is a specialized deterministic engine that runs alongside Unity. Or custom implementation with Unity's networking.


**Unreal**: similar — no built-in lockstep, but multiplayer framework can support it. Custom architecture in C++ for deterministic simulation.


For game-engine selection in RTS: specialized middleware (Quantum) is increasingly popular. Custom engines (Total War's, Frostbite) have lockstep implementations tailored to their games.


## 26.X Exercises


### Concept Check


**Q1.** What is lockstep simulation?


Hint
Same simulation on all clients; only inputs are sent.


**Answer:** Lockstep: every client runs the exact same deterministic simulation in parallel. The only network traffic is each player's inputs (commands). Each client applies the inputs and advances the simulation; identical inputs produce identical outputs, so the simulations stay synchronized without sending world state.


**Q2.** Why does lockstep require deterministic simulation?


Hint
Without determinism, different clients' simulations diverge from the same inputs.


**Answer:** If two clients run the simulation with the same inputs but produce different outputs (due to non-determinism: different PRNG state, different floating-point behavior, different system-time reads, etc.), their game states diverge. After a few ticks, the divergence is visible: units in different positions, different combat outcomes, etc. The game becomes inconsistent.


Determinism — identical inputs always produce identical outputs — is the prerequisite for lockstep to work. Without it, lockstep is impossible.


**Q3.** What's the input lag in lockstep with a 30 Hz tick rate and 3 ticks of input delay?


Hint
3 × (1/30) seconds.


**Answer:** $3 \times 33.33$
### Application Problems


**Q1.** An RTS game has 8 players, each with up to 200 units. Each tick (at 30 Hz), each player issues ~1 command, average 30 bytes per command (a few unit IDs + a target). Estimate the bandwidth needed for lockstep vs server-authoritative architectures.


Hint
Lockstep: 7 × 50 bytes × 30 Hz (same 50 bytes/command estimate as §26.5). Server-auth: depends on per-unit state size.


**Answer:**
**Lockstep**: each client receives 7 other players' commands per tick at ~50 bytes/command (the §26.5 estimate). $7 \times 50 = 350$
**Server-authoritative**: server sends world state (or deltas) to each client. With 200 × 8 = 1600 units, each with position (12 bytes) and velocity (12 bytes) and id (4 bytes): 28 bytes per unit per update. 1600 × 28 = 44.8 KB per tick. At 30 Hz: 1.3 MB/s. (Compressed and delta-encoded, maybe 50-150 KB/s in practice — still 10x lockstep.)


Lockstep wins on bandwidth by an order of magnitude. For 1990s-2000s internet connections, this was essential.


**Q2.** A lockstep game has 4 players. Player A's connection has a 300 ms RTT spike. What happens to the simulation?


Hint
Lockstep waits for all inputs.


**Answer:** The simulation can't advance the next tick until all 4 players' inputs for that tick have arrived. Player A's inputs are delayed by ~150 ms (half RTT) more than usual. The simulation pauses; all players see "Waiting for Player A..." or similar dialog.


When Player A's input arrives, the simulation advances. The other players experience this as a sudden hitch — gameplay frozen for 150 ms, then catches up.


If Player A's connection is consistently bad, the game becomes unplayable for everyone. RTS games usually have a "drop player" option to kick the laggy player and continue with the rest.


**Q3.** Why is fighting-game gameplay incompatible with lockstep?


Hint
Frame-perfect inputs. Input lag matters.


**Answer:** Fighting games require frame-perfect inputs (a "1-frame combo" is 1/60 second = 16.67 ms). With lockstep input delay of 2-6 ticks (67-200 ms), every input is delayed enough to break frame-perfect timing. Combos that worked offline are impossible.


Fighting games use rollback (Chapter 27b) instead: each player's local inputs are applied immediately; opponents' inputs are predicted optimistically, then corrected by rolling back and replaying when the actual inputs arrive. Effective input lag: 0 frames locally; small frame count for corrections.


The genre-specific architecture choice matters here. Lockstep would kill fighting games; rollback is the right tool.


### Think Deeper


**Q1.** Some games combine lockstep with server validation: clients run lockstep peer-to-peer, but a server periodically checks state hashes. What's the benefit?


Hint
Anti-cheat + bandwidth efficiency.


**Discussion:** Pure lockstep is peer-to-peer; clients trust each other to faithfully execute the simulation. A malicious client could modify its local state (give itself extra units, mark itself invulnerable, etc.) and the others wouldn't know — until the state hashes diverge, but by then the cheater has had time to act.


Server-validated lockstep:


- Clients still exchange inputs (as in pure lockstep), maintaining bandwidth efficiency.
- Periodically (every 100-500 ticks), each client computes a state hash and sends to the server.
- The server compares hashes; if they diverge, identify the divergent client and either kick them or rewind to the last consistent state.


Benefits: lockstep's bandwidth efficiency + server's anti-cheat authority. The trade-off: requires a server (not peer-to-peer), and hash divergence detection has latency (a cheater might have several seconds of effect before being caught).


Modern competitive RTS games (StarCraft II, Age of Empires IV) use this pattern. The server isn't authoritative over the game state (clients are), but it's authoritative over "is this match valid?"


**Q2.** Lockstep's input delay is a design parameter. With longer delay, more network slack but more perceived input lag. How would you design an adaptive system that adjusts based on connection quality?


Hint
Measure RTT; set delay = max RTT + margin.


**Discussion:** An adaptive input delay scheme:


1. **Measure RTT**: each client tracks its RTT to other clients (via timestamp pings).
2. **Compute max RTT**: among all player pairs.
3. **Set input delay**: $\text{delay\_ticks} = \lceil(\text{max\_RTT} + \text{margin}) / \text{tick\_duration}\rceil$
**Periodically reassess**: every few seconds, recompute. If RTT changes significantly, adjust delay.
4. **Transition smoothly**: increase delay immediately if needed (don't risk underrun); decrease only gradually (avoid hysteresis).


The challenge: changing input delay mid-game means the simulation can't be perfectly deterministic across the change. Most lockstep games lock the input delay at match start based on initial RTT measurements; only emergency adjustments mid-match.


The deeper insight: lockstep's input delay is a "global" parameter chosen for the worst connection in the match. A 99th-percentile bad connection forces everyone to suffer. This is why lockstep doesn't scale to large player counts (you can't have low input delay with many players globally).


## Chapter Summary


Lockstep simulation: every client runs the exact same deterministic simulation in parallel; only inputs are exchanged over the network. Bandwidth scales with player count, not world complexity — the architecture that makes RTS games with thousands of units possible.


Determinism is essential: same PRNG, same fixed timestep, no platform-dependent operations. Hard to maintain perfectly; floating-point or fixed-point implementations are both used. Cross-platform determinism is impractical.


Input delay (2-6 ticks) covers network latency for ordinary RTTs. The slowest player's RTT determines the simulation's pace — everyone waits for the laggy player.


Sweet spot: RTS games. StarCraft, Age of Empires, Warcraft III, Total War — all use lockstep. The 67-200 ms input lag is tolerable for RTS gameplay; the bandwidth efficiency is critical for many-unit battles.


Not suited for action games (input lag), fighting games (frame-perfect requirement), or cross-platform multiplayer (determinism).


The dungeon crawler explicitly does NOT use lockstep — it's a co-op action game, requiring responsive controls and server-authoritative anti-cheat. Lockstep is studied here as a comparative case.


Chapter 27a introduces the FPS architecture: client prediction with server reconciliation. Zero local input lag at the cost of occasional "snap" corrections. The dungeon crawler's actual architecture.


**Next reading**: Mark Terrano &#x26; Paul Bettner, "1500 Archers on a 28.8: Network Programming in Age of Empires and Beyond" (GDC 2001) — the classic write-up of lockstep RTS at production scale, with bandwidth math and desync diagnostics.


---

© Socratopia — socratopia.app← PreviousThe Lag Problem — What Math Hides Behind "Why Did I Get Hit Around the Corner?"Next →Chapter 27a: Client Prediction and Server Reconciliation — The FPS Default•*The ending pins down why the dungeon crawler can't use lockstep — want to chase the thread on why action games are so allergic to its built-in input delay, even when bandwidth would otherwise be a win?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 27a: Client Prediction and Server Reconciliation — The FPS Default


The dungeon crawler is a co-op action game. Its networking architecture is **client prediction with server reconciliation** — the standard for FPS games (Counter-Strike, Overwatch, Apex Legends) and most action multiplayer games. The key insight: don't wait for the server. Apply the player's inputs locally immediately for zero-latency response; when the server's authoritative state arrives, reconcile any mispredictions.


This is the architecture the dungeon crawler ships with. Lockstep (Chapter 26) was sluggish for action; rollback (Chapter 27b) is overkill for co-op. Client prediction with reconciliation is the right tool. This chapter covers the math, the architecture, and the issues — including the famous "rubber-banding" artifact.


## 27a.1 The basic idea


**Without client prediction**: player presses a button; client sends input to server; server processes and sends new state; client renders. Total latency: ~100-200 ms (RTT + processing). Game feels sluggish.


**With client prediction**: player presses a button; client *immediately* simulates the action locally (e.g., character starts moving) AND sends input to server. Local response: ~16 ms (one render frame). Game feels responsive.


When the server's authoritative state arrives later (after RTT), compare to what the client predicted. Two cases:


- **Match**: client's prediction was correct. No visible action — silently accept the server's state, continue predicting.
- **Mismatch**: client's prediction was wrong (e.g., the server has additional information the client didn't — another player's action, server-side adjustment). Snap to the authoritative state; re-run the player's queued unconfirmed inputs from the new server-authoritative starting state.


The client always shows the player's local prediction (instant response). The server always has authority (no cheating, no inconsistency between clients).


## 27a.2 The prediction loop


```
class ClientPrediction:
    FIXED_DT = 1.0 / 60.0  # seconds per simulation tick (60 Hz)

    def __init__(self):
        self.last_server_state = None
        self.last_server_input_sequence = 0
        self.local_input_history = []  # list of (sequence_number, input) tuples
        self.predicted_state = None
        self.next_input_sequence = 0

    def on_local_frame(self, input, dt):
        # Stamp input with sequence number
        seq = self.next_input_sequence
        self.next_input_sequence += 1
        # Send input to server
        send_to_server(seq, input)
        # Store for reconciliation
        self.local_input_history.append((seq, input))
        # Predict locally
        self.predicted_state = simulate_one_step(self.predicted_state, input, dt)

    def on_server_state(self, server_state, last_input_seq_processed):
        # Server applied inputs up to and including this sequence number
        self.last_server_state = server_state
        self.last_server_input_sequence = last_input_seq_processed

        # Discard local inputs that the server has already processed
        self.local_input_history = [(s, inp) for s, inp in self.local_input_history
                                    if s > last_input_seq_processed]

        # Re-predict from the server's state, applying queued unconfirmed inputs
        self.predicted_state = self.last_server_state
        for seq, inp in self.local_input_history:
            self.predicted_state = simulate_one_step(self.predicted_state, inp, self.FIXED_DT)
```


Two key data:


- `local_input_history`: the player's inputs since the last server-authoritative state, each with a sequence number.
- `last_server_input_sequence`: the highest input sequence the server has processed.


When the server's state arrives, the client knows which of its inputs are "confirmed" (≤ `last_server_input_sequence`) and which are "queued" (>). The queued inputs are re-applied to the server's authoritative state to compute the new predicted state.


The result: the predicted state is always "server-authoritative + my unconfirmed inputs." Whenever the server's authority updates, the prediction updates too.


## 27a.3 The "snap" problem


When the prediction was wrong, the predicted state must snap to the authoritative state. If the snap is small (a fraction of a meter), invisible. If large (a meter or more), visible — the character "teleports" by a small amount.


The cause: the server has information the client didn't (another player's actions, server-side AI, world events). When that information arrives, the client must correct its prediction.


The fix: instead of an instant snap, smoothly interpolate the visible position from the (predicted, but wrong) value toward the authoritative value over several frames. The player sees a smooth correction; the underlying state is server-authoritative.


```
def smooth_correction(visible_pos, target_pos, smoothing_rate, dt):
    diff = target_pos - visible_pos
    visible_pos += diff * smoothing_rate * dt  # exponential smoothing
    if magnitude(diff) &#x3C; epsilon:
        visible_pos = target_pos
    return visible_pos
```


The `smoothing_rate` controls how fast the correction happens. Too slow: corrections are visible as drift. Too fast: corrections are still visible as snap. Typical: 5-20 per second (correction completes in 100-500 ms).


For very large mispredictions (e.g., the player was killed but predicted alive), don't smooth — just snap. Smoothing makes sense for small errors; large errors are gameplay events that need to be visible immediately.


## 27a.4 Server reconciliation in detail


The server is authoritative. Each tick:


1. Receive inputs from all clients (with sequence numbers).
2. Process inputs (apply them to authoritative state).
3. Advance simulation.
4. Send authoritative state + "last processed input sequence" to each client.


The client uses the "last processed sequence" to know which of its inputs are confirmed and which are still queued. The reconciliation algorithm above is the standard pattern.


What goes in the server's state update? Options:


- **Full state**: every entity's position, velocity, health, animation state. Verbose but simple.
- **Delta**: only what changed since last update. More efficient but complex.
- **Snapshots**: full state every N frames, deltas in between. The common pattern.


For 2-4 player co-op, full-state updates at 20-30 Hz are usually fine bandwidth-wise. For many-player FPS, deltas and interest management (only send what each client can see) are necessary.


## 27a.5 Entity interpolation (for other players)


The local player's prediction handles their own character. What about *other* players?


Other players' inputs reach the server with their own latency, then their authoritative positions are sent to the client. The client's view of other players is always slightly behind the actual server state.


Strategy: maintain a buffer of recent authoritative snapshots for each other player. Render them at a delayed time (typically 100-200 ms behind the latest received). Interpolate between buffered snapshots for smooth motion.


```
class OtherPlayerInterpolation:
    def __init__(self, interpolation_delay):
        self.snapshots = []  # list of (timestamp, state)
        self.interpolation_delay = interpolation_delay

    def on_server_update(self, timestamp, state):
        self.snapshots.append((timestamp, state))
        # Discard old snapshots
        cutoff = max(ts for ts, _ in self.snapshots) - 1.0
        self.snapshots = [(ts, s) for ts, s in self.snapshots if ts > cutoff]

    def get_render_state(self, current_time):
        render_time = current_time - self.interpolation_delay
        # Find two snapshots straddling render_time
        for i in range(len(self.snapshots) - 1):
            t1, s1 = self.snapshots[i]
            t2, s2 = self.snapshots[i + 1]
            if t1 &#x3C;= render_time &#x3C;= t2:
                alpha = (render_time - t1) / (t2 - t1)
                return lerp(s1, s2, alpha)
        # Fall back: latest snapshot
        return self.snapshots[-1][1]
```


The interpolation delay (100-200 ms) is "the time we render behind real time." It buys time for snapshots to arrive even with packet loss or jitter, eliminating extrapolation-induced "rubber-banding" for other players.


Trade-off: the player sees other players ~100 ms behind. This is the source of the "hit around the corner" issue (Chapter 25 §25.3): the player aims at where the other player visually was, the server checks against where they actually are now (i.e., the rendered view minus the interpolation delay), and the geometry might say "hit" even though it looks "miss." Lag compensation logic on the server addresses this.


## 27a.6 Lag compensation


When the server processes a player's shot, it must decide: did the shot hit?


The server's authoritative state is "now," but the shot was fired based on what the player *saw*, which was 100-200 ms ago (delay from interpolation + RTT). To make the hit-test consistent with the player's view, the server **rewinds** the world by that delay before checking the hit.


```
def process_shot(shot, shooter_view_delay):
    # Rewind the world by the shooter's view delay
    rewound_state = get_historical_state(current_time - shooter_view_delay)
    # Check if the shot hits any target in the rewound world
    for target in rewound_state.players:
        if shot_intersects_player(shot, target):
            apply_damage(target.id, shot.damage)
            return True
    return False
```


The server maintains a history of player positions (the last ~500 ms typically). Lag compensation queries this history at the shooter's view time.


Cost: the target player, who has moved to safety in real-time, suddenly takes damage for a position they were at 100-200 ms ago. From their perspective: "I'm safe, how did I get hit?" The famous artifact.


It's a trade-off: with lag comp, fast-moving targets are hittable. Without it, they're nearly impossible to hit in laggy conditions. Most modern FPS games choose lag comp; the artifact is accepted as the cost of playability.


## 27a.7 The dungeon-crawler's networking


The dungeon crawler runs at 60 Hz fixed physics, with networking layered on top:


- **Local player**: client prediction. Inputs applied immediately; locally simulated; corrections from server.
- **Other players**: interpolation buffer, 150 ms delay. Smooth visuals at the cost of slight visual lag.
- **AI enemies**: server-authoritative; client renders interpolated state.
- **Projectiles**: server-authoritative for hit detection; client renders interpolated trajectories.
- **Combat**: lag compensation for player-vs-enemy hit detection.


Server tick rate: 30 Hz (snapshots to clients twice per simulation tick to limit bandwidth). Or 60 Hz with delta compression.


For 4-player co-op, this scales fine: server bandwidth maybe 20-50 KB/s per client; CPU cost manageable.


## 27a.8 Boxed vs Built


Engines provide client prediction architecture:


- **Unreal**: `CharacterMovementComponent` has built-in client prediction. Players' character motion is predicted client-side and reconciled with the server. Custom code can extend the prediction for other actions.
- **Unity**: Netcode for GameObjects provides client prediction primitives. Third-party libraries (Mirror, Photon) also offer.
- **Godot**: NetworkSynchronizer and ENet-based custom implementations.


In all three, the architecture is standard. You configure server tick rate, prediction window, interpolation delay; the engine handles the math.


### Common Misconception


**"Client prediction is just sending inputs early."** It's the local simulation of the consequences of those inputs, plus reconciliation when the server's authoritative state arrives. The "early sending" is just one part.


**"Rubber-banding is a network problem."** It's a *prediction* problem: the client predicted wrong, and the correction is visible. With smoother prediction or smoothing of corrections, rubber-banding is reduced.


**"Lag compensation always hits."** It hits if the shot would have hit at the time the shooter fired (according to server's record of the past). Subject to validation: server should also check that the shot is physically plausible (no shooting through walls because of an inflated lag-comp window).


### When This Goes Wrong


1. **"My player jumps back to old positions sometimes."** Reconciliation snap. Too-aggressive snap; add smoothing. Or the prediction is too noisy; adjust.


2. **"Other players look like they're sliding/floating."** Interpolation delay too small (buffer empty when needed) or no interpolation at all. Tune the interpolation delay.


3. **"My shots don't hit visible targets."** Lag compensation issue. Server's hit detection is using a different time than what the client saw. Adjust lag-comp parameters.


4. **"Player's predicted state diverges from server frequently."** Server-side logic the client doesn't know about (random events, AI decisions). Either tell the client more, or accept more frequent corrections.


## What Engines Do With This (Unity first)


**Unity Netcode for GameObjects**: built-in client prediction primitives. NetworkTransform component handles position prediction and reconciliation. Custom NetworkBehaviour for non-transform predictions.


**Unreal**: Movement Component prediction is built-in. Custom prediction for other actions via `IsPredictable()` and replication callbacks.


**Godot 4**: MultiplayerSynchronizer node for replication; custom code for prediction. Less out-of-the-box than Unity/Unreal but flexible.


## 27a.X Exercises


### Concept Check


**Q1.** What is client prediction in multiplayer games?


Hint
Locally simulating the player's action before server confirmation.


**Answer:** Client prediction: when the player presses a button, the client immediately simulates the action locally (e.g., character starts moving) AND sends the input to the server. The player sees instant response (~16 ms = one frame). When the server's authoritative state arrives later (after RTT), the client compares its prediction; if correct, silent acceptance; if wrong, the visible state is corrected (snap or smooth).


**Q2.** What is server reconciliation?


Hint
Comparing client prediction with server authoritative state.


**Answer:** Server reconciliation: when the server's authoritative state arrives, the client compares it to its predicted state. The server tells the client "I've processed your inputs up through sequence N." The client discards its already-confirmed inputs and re-applies its remaining unconfirmed inputs to the server's authoritative state. The result is the new predicted state.


If the recomputed predicted state matches the previous, no visible change (silent acceptance). If different, the visible state snaps or smoothly corrects to the new prediction.


**Q3.** Why is interpolation used for displaying other players?


Hint
Other players' updates arrive in bursts; interpolation smooths between them.


**Answer:** Other players' state updates arrive from the server periodically (20-30 Hz, not every frame). Without interpolation, the rendered position would jump between updates (jerky motion). With interpolation, the position is smoothly transitioned between consecutive updates, giving fluid visuals.


A small delay (100-200 ms) is added so there's always a "next" snapshot to interpolate toward. Without the delay, the system would have to extrapolate (risky for direction-changing entities).


### Application Problems


**Q1.** A player has 100 ms RTT. With client prediction, what's the perceived input lag for the local player's actions? Without client prediction?


Hint
With prediction: ~16 ms. Without: full server round trip.


**Answer:**
With client prediction: the local player sees the response within one render frame (~16 ms at 60 Hz). Server arrives 100 ms later for verification, but the visual response is already there.


Without client prediction: the player must wait for the server's response. Round trip: 100 ms. Plus server processing (~16 ms) and client rendering (~16 ms). Total: ~132 ms perceived input lag — sluggish for action games.


The difference (16 ms vs 132 ms) is the value of client prediction. For action games, this is the difference between "feels responsive" and "feels broken."


**Q2.** A client sends 60 inputs per second; each input has a sequence number. The server processes inputs at 30 Hz. After 1 second, the client has sent inputs 1-60; the server has acknowledged inputs through 30. What's in the client's local_input_history?


Hint
Inputs after sequence 30.


**Answer:** The client retains inputs whose sequence > 30. Those are inputs 31, 32, ..., 60 — 30 inputs total. These are the "unconfirmed" inputs that will be replayed when the server's next update arrives.


The server's next update (at the next 30 Hz tick) might acknowledge inputs through sequence ~32 or so (allowing for network latency). The client discards inputs 31-32, keeps 33-60, and re-predicts from the new server state.


The local_input_history holds about RTT/input_rate inputs at steady state. With 100 ms RTT and 60 Hz inputs: ~6 inputs in flight.


**Q3.** Why does lag compensation produce the "hit around the corner" experience?


Hint
Server rewinds to the shooter's view time.


**Answer:** When Player B fires a shot, the server compensates by checking the hit against Player A's position 100-200 ms ago (the time Player B's screen showed). If Player A was at the corner at that time, the shot connects.


Player A, on their own screen, has moved past the corner. They see themselves as safe. But the server's hit-test used the old position, and the damage is applied.


From Player A's perspective: "I'm behind cover, how did I get hit?"


The server isn't wrong; it's applying the rule that "the shot should hit if it visually connected at the time it was fired." Without lag comp, fast-moving Player A would be impossible to hit in laggy conditions. With lag comp, they get hit retrospectively. Trade-off.


### Think Deeper


**Q1.** Client prediction works for the local player's actions. What about actions that depend on game state the client doesn't have (e.g., a network-spawned random number for a critical hit)?


Hint
Client can't predict without information.


**Discussion:** Server-side random events (loot drops, critical hits, AI decisions) can't be predicted by the client without information. Options:


1. **Predict and snap**: client predicts a "normal" outcome (no crit, no special effect); when the server reveals the actual outcome, snap to the correct visual. Player sees a "crit indicator pops in" effect that wasn't predicted. Acceptable for rare events; jarring for common ones.


2. **Seed sharing**: server tells the client the random seed for upcoming events at the start of an action. Client predicts the outcome correctly. Works if events are deterministic from a seed; harder for events depending on multi-player interactions.


3. **Delay the action**: client doesn't predict the random event; waits for server. Player sees a delay between input and special effect. Acceptable for some events; bad for combat hits.


4. **Hide the prediction**: visual effects don't show until server confirms. The shot fires immediately (predicted) but the "hit confirmed" effect appears only when the server's authoritative damage arrives. Smaller mispredict if the predicted hit doesn't actually happen.


Production games combine these. Critical events use seed sharing or server-authoritative timing; cosmetic events use prediction with snap.


**Q2.** Modern competitive shooters (Overwatch, Valorant, Apex Legends) all use client prediction with reconciliation. Yet players still complain about hit-registration issues. Why is this hard to solve completely?


Hint
Multiple sources of inconsistency.


**Discussion:** Several sources contribute to "feels wrong" hit detection:


1. **Lag compensation window**: server rewinds for the shooter, hitting opponents at old positions. This is the famous "hit around the corner."


2. **Network jitter**: snapshots arrive irregularly; interpolation buffer adds 100-200 ms of latency for other players. The "where I see them" lags behind where they actually are.


3. **Server tick rate**: the server processes events at a discrete rate (60 Hz or so). Events happening between ticks are quantized to the nearest tick. Sub-tick precision is lost.


4. **Cheats and exploits**: some "missed hits" are due to opponents using cheats (wall hacks, aim assists). Hard for the player to distinguish from legitimate gameplay artifacts.


5. **Perception bias**: players remember missed shots; forget hit shots. Statistically, the "feel" of hit registration is often worse than the actual numbers.


6. **Hit registration physics**: server's collision detection might differ subtly from client's (e.g., server uses simpler shapes). Edge cases produce inconsistencies.


Modern games minimize these but can't eliminate them. The trade-offs are inherent to the architecture: any system that gives both responsive local controls AND server authority has these issues. The alternative (lockstep with everyone waiting for everyone) is worse for action games.


## Chapter Summary


Client prediction with server reconciliation is the FPS architecture: the client predicts the consequences of the player's inputs immediately for zero-latency response; when the server's authoritative state arrives, the client reconciles by replaying unconfirmed inputs from the server's new state.


The reconciliation produces small corrections that are invisible most of the time and visible as small snaps (or smooth corrections) when the prediction was wrong. Other players are rendered via interpolation buffer for smooth visuals (with a 100-200 ms delay).


Lag compensation lets the server rewind to the shooter's view time for hit detection, making fast-moving targets hittable but producing the "hit around the corner" experience for the target.


The dungeon crawler ships with this architecture. For 4-player co-op with action gameplay, it's the right balance of responsiveness, fairness, and anti-cheat.


The architecture is built into every modern game engine. Unreal's Character Movement Component, Unity's NetworkTransform, Godot's MultiplayerSynchronizer all implement client prediction primitives.


Chapter 27b closes the book with rollback netcode — the fighting-game architecture. Rollback predicts opponents' inputs optimistically and replays the simulation when corrections arrive. Different trade-offs; ideal for 2-player precision games like fighters. Not used in the dungeon crawler but worth studying for the complete picture of multiplayer architectures.


**Next reading**: Yahn Bernier (Valve), "Latency Compensating Methods in Client/Server In-game Protocol Design and Optimization" (developer.valvesoftware.com) — the Source Engine networking paper, the de facto reference for FPS client prediction + lag compensation.


---

© Socratopia — socratopia.app← PreviousLockstep as the RTS Gold Standard — Deterministic Simulation Plus Input SynchronizationNext →Chapter 27b: Rollback Netcode as the Fighting-Game Gold Standard•*Want to talk through why the dungeon crawler picked this architecture over lockstep or rollback, and how it ends up balancing the responsiveness, fairness, and anti-cheat triangle that always comes packaged with it?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 27b: Rollback Netcode as the Fighting-Game Gold Standard


Fighting games have the most stringent latency requirements in multiplayer gaming. A 1-frame combo at 60 FPS is 16.67 ms. Players' inputs must be reliable to the frame. Lockstep's input delay would kill the genre. Client prediction's rubber-banding visible on opponents would break frame-perfect timing.


The solution: **rollback netcode**. Each client optimistically predicts the opponent's inputs (usually "same as last frame"), simulates forward. When the opponent's actual inputs arrive, the client rolls back the simulation to the time of those inputs and replays forward with the correct inputs. The local player sees their own inputs at zero latency; the opponent is shown with brief, smooth corrections.


Rollback was popularized by GGPO (Good Game Peace Out, 2006, by Tony Cannon) and is now standard in modern fighting games (Street Fighter V, Guilty Gear Strive, Mortal Kombat, Killer Instinct, Tekken 8). This chapter covers the rollback algorithm, the state serialization requirement, and the genre fit.


The dungeon crawler does NOT use rollback. Chapter 27a's client prediction is the right tool for 2-4 player co-op. Rollback is studied here as a comparative case — for understanding why fighting games made this specific choice and what it costs.


## 27b.1 The rollback insight


Fighting games are 2-player, with small state (two characters, hitboxes, projectiles, animation states — maybe a few kilobytes total). Latency-sensitive (frame-perfect inputs). Symmetric (no server; peer-to-peer).


The rollback insight: don't wait for the opponent's input. Predict it (assume "same as last frame"). Simulate forward. When the actual input arrives, roll back the simulation to that input's frame, replay forward with the correct input.


If the prediction was correct: no visible change.
If the prediction was wrong: the world briefly "ghosts" — the previous prediction is replaced by the corrected timeline.


The local player's inputs are always applied to the local simulation immediately. The opponent's inputs are predicted and corrected. Result: zero local input lag, visible only as occasional "ghosting" of the opponent's actions when predictions are wrong.


## 27b.2 The rollback loop


```
class RollbackNetcode:
    MAX_HISTORY = 15  # frames; covers up to ~250 ms RTT at 60 Hz

    def __init__(self, initial_state):
        self.game_state = initial_state
        self.history = []  # list of (frame_number, game_state, both_players_inputs)
        self.current_frame = 0

    def advance_one_frame(self, local_input, opponent_input_prediction):
        # Snapshot the current state into history
        self.history.append((self.current_frame, deepcopy(self.game_state),
                            (local_input, opponent_input_prediction)))
        # Apply inputs and advance
        self.game_state.apply_inputs(local_input, opponent_input_prediction)
        self.game_state.simulate_one_step()
        self.current_frame += 1
        # Cap history size
        if len(self.history) > self.MAX_HISTORY:
            self.history.pop(0)

    def on_opponent_input_arrival(self, frame_number, actual_input):
        # Find the corresponding history entry
        for i, (f, state, (local, predicted_opp)) in enumerate(self.history):
            if f == frame_number:
                if predicted_opp != actual_input:
                    # Mispredict; rollback — write the corrected state back to self.
                    self.game_state = deepcopy(state)
                    # Replay from this frame forward with corrected opponent input
                    for j in range(i, len(self.history)):
                        f_j, _, (local_j, predicted_opp_j) = self.history[j]
                        effective_opp = actual_input if j == i else predicted_opp_j
                        # Re-store the new state in history
                        self.game_state.apply_inputs(local_j, effective_opp)
                        self.game_state.simulate_one_step()
                        self.history[j] = (f_j, deepcopy(self.game_state), (local_j, effective_opp))
                    self.current_frame = self.history[-1][0] + 1
                break
```


Each frame: snapshot the state, apply inputs (local + predicted opponent), advance simulation, store in history. When opponent's actual input arrives (after RTT), find the corresponding frame in history; if the prediction was wrong, roll back the simulation to that state and replay forward with corrected input.


The history buffer size is set to cover the maximum expected RTT. At 60 FPS with 100 ms RTT: 6 frames of history. With 200 ms RTT: 12 frames. Most rollback implementations keep 8-15 frames of history.


## 27b.3 State serialization


Rollback requires saving the game state every frame so we can restore it for a rollback. The state must be:


- **Complete**: everything needed to deterministically continue the simulation must be saved.
- **Fast to serialize**: ideally a memcpy of a struct (~kilobytes).
- **Fast to restore**: also a memcpy.


For fighting games, the state per frame is typically 1-10 KB:


- Two characters: position, velocity, animation frame, hit/hurt boxes, state machine state.
- Projectiles (if any): position, velocity, owner.
- Counter timers, super meters, life bars.
- Random number generator state.


Memcpy of 10 KB is ~3 microseconds on modern hardware. Per frame, this is negligible. For 8-15 frames of history: 80-150 KB total. Trivial memory footprint.


This is why rollback works for fighting games: the state is small. For RTS games (Chapter 26's lockstep target) with hundreds of units, the state would be megabytes; rollback's per-frame snapshot would be too expensive. For dungeon-crawler-scale (4 players, AI, environment), state might be 100KB+; rollback would be feasible but unnecessary (client prediction is simpler).


## 27b.4 The replay cost


Rolling back N frames means replaying N frames of simulation. For 60 FPS fighters, each frame's simulation costs ~100 microseconds. Replaying 10 frames: ~1 ms. Manageable.


For complex games (physics, AI), replay costs more. If replay takes longer than the original simulation, the rollback can fall behind real-time. Rollback works best when the simulation is fast — fighting games' deterministic, frame-by-frame logic fits perfectly.


## 27b.5 The "ghost" visual artifact


When a misprediction occurs and the rollback replays a different sequence of events, the player briefly sees the "old" predicted timeline followed by the "new" actual timeline. Visual artifacts:


- A character that "appears to teleport" by a small amount.
- An attack that "didn't connect, then suddenly did" (or vice versa).
- Projectiles that "rewind and re-emit."


For fighting games, these are barely visible — the 10-15 frames affected are a fraction of a second, and players are focused on their own characters. The local character's inputs are always applied at zero latency; only the opponent's actions can appear to ghost.


Modern fighters minimize ghosting by:


- Predicting "same as last frame" (usually correct because players hold or release inputs across many consecutive frames — the previous frame's input is a strong default at 60 Hz, where any single frame is 16 ms).
- Limiting rollback length (cap history at 8-10 frames; reject very-late inputs).
- Visual smoothing for small ghosts (interpolate between predicted and corrected positions).


The artifact is the cost of zero-latency local response in 2-player games. Players accept it because the alternative (input delay) would kill the genre.


## 27b.6 Why rollback doesn't work for RTS or large games


For lockstep, you wait. For client prediction with server reconciliation, the server is authoritative and corrections come from the server (not from other clients' inputs). Rollback is essentially "client-side simulation with optimistic prediction of all other inputs."


Issues with rollback at scale:


- **State size**: too large to serialize every frame. RTS with thousands of units: megabytes per state. Saving 10 such states per frame: tens of megabytes per second. Impractical.
- **Replay cost**: replaying 10 frames of RTS simulation (with pathfinding, AI, physics) takes longer than 10 frames of real-time. Spiral of death.
- **Multi-player divergence**: with many players, prediction errors compound. Rollback works for 2 players (predicting one opponent); for 8 players, predicting 7 opponents' inputs is much more likely to have an error.
- **Cross-platform**: rollback requires deterministic simulation, same as lockstep. Cross-platform fighters are rare for this reason.


The math holds: rollback is fundamentally a 2-player technique for games with small state and fast simulation. Fighting games match perfectly. Anything bigger drops back to client prediction with server reconciliation (Chapter 27a).


## 27b.7 GGPO and the rollback ecosystem


**GGPO** (Tony Cannon, 2006) was the first widely-used rollback library. It abstracted the rollback algorithm and let game developers integrate it without writing the synchronization from scratch. GGPO's existence drove the fighting-game community's adoption of rollback.


Modern descendants:


- **GGPO 2** / **GGPO Plus**: continued development.
- **EOS Lobby** + custom rollback: many studios build on Epic Online Services for matchmaking, use custom rollback for gameplay.
- **NetEase Rollback** (used in Naraka: Bladepoint): high-quality rollback in a non-fighting genre.
- **Engine integrations**: Unity and Unreal both have rollback-supporting middleware (Photon Quantum's deterministic ECS, custom plugins).


Cross-game rollback adoption was slow (1990s-2000s many fighters used "delay-based netcode" instead, with much worse online play quality). The 2010s saw a generational shift: Skullgirls, Killer Instinct, Guilty Gear Strive all launched with rollback. Now any new fighter without rollback is considered behind the curve.


The deeper insight: rollback's per-frame state save + replay seems expensive, but for the right game (2 players, small state) it's the architecture that makes online play approach the responsiveness of offline play. A rollback netcode running locally still incurs zero added latency above the engine's normal frame pipeline, while opponents' inputs are predicted forward and corrected silently as they arrive — so the local input loop is effectively offline-quality even when an opponent is 100 ms away.


## 27b.8 The dungeon-crawler isn't rollback (and shouldn't be)


The dungeon crawler hits all four of §27b.6's anti-rollback constraints: 4 players (not 2 — Mis-prediction Rate climbs to ~95% for random RPG actions across 3 opponents), megabyte-scale state (complex AI, projectiles, environment), server-authoritative anti-cheat (rollback is conceptually peer-to-peer), and action-RPG gameplay where frame-perfect inputs aren't critical (so the latency budget doesn't justify the cost). Client prediction with server reconciliation (Chapter 27a) is the right fit: lower bandwidth, scales to more players, server authority preserves anti-cheat.


Rollback is genre-specific. The dungeon crawler is a different genre.


## When This Goes Wrong


**"The simulation desyncs after a rollback."** The most common rollback failure: state serialization is incomplete. Something in the game state was not saved — an RNG seed, a timer, a flag. After rollback, the replayed simulation diverges from what it should produce because the restored state is missing a piece. Fix: identify what the simulation reads; save all of it. State hashing (see Think Deeper Q2 below, and Chapter 26 §26.6) catches this: if both clients' states hash differently after a supposedly deterministic replay, something wasn't serialized. Add fields to the serialized struct until the hashes match.


**"Rollback works in testing but desyncs in real play."** Timing-dependent state. Some games read system time or wall-clock delta during simulation (e.g., `DateTime.Now` for something). After rollback, the replayed frames see different wall-clock times than the original frames — the simulation diverges. Fix: simulation must be deterministic under a frame counter, not wall-clock time. Pass frame number as the sole time source into the simulation; never read system time inside the simulation loop.


**"Rollback feels jittery."** The prediction model ("same as last frame") is wrong too often. Common cause: the opponent has rapid state changes (charge release, long combos) that don't fit the "same as last" prediction. Fix: better prediction — weighted average of recent inputs, or motion-aware prediction for known combo sequences. Alternatively, accept the jitter and tune visual smoothing.


**"Inputs are being dropped."** History buffer is too short. An input arrived after 200 ms, but history only holds 8 frames (133 ms at 60 FPS). The system can't find the corresponding frame; the input is rejected. Fix: increase `MAX_HISTORY`. Monitor the RTT distribution for your player base; set history size to cover the 95th percentile RTT.


**"Rollback replay causes frame rate drops."** Replay cost is too high. For a game whose simulation takes 12 ms per frame, replaying 10 frames = 120 ms extra CPU — skipping an entire rendered frame. Fix: profile the simulation and reduce its cost (cache pathfinding, skip AI recalculation on replayed frames if the AI state is deterministic). Alternatively, limit rollback depth to 5 frames and reject very-late inputs (accepts some mispredictions to bound cost).


## 27b.9 Boxed vs Built


Rollback is rarely a built-in engine feature. The constraints (state serialization, deterministic simulation, peer-to-peer setup) are application-specific. Engines provide building blocks; you assemble rollback on top.


For fighter projects:


- **GGPO library**: the standard. Wraps the rollback algorithm.
- **Photon Quantum**: deterministic ECS with rollback support.
- **Custom**: many fighters build their own rollback tailored to their specific simulation.


For the dungeon-crawler (and most games): use Chapter 27a's architecture via Unreal's character movement, Unity's Netcode, or Godot's MultiplayerAPI.


## What Engines Do With This (Godot first)


**Godot 4**: no built-in rollback. The deterministic `RandomNumberGenerator` and fixed-rate `_physics_process` give the foundations; rollback is application-layer code. Community projects (e.g., `godot-rollback-netcode` by Snopek) provide GGPO-style libraries.


**Unity**: no built-in rollback. Photon Quantum (a deterministic ECS) runs alongside Unity and supports rollback; community libraries (e.g., Unity-Netcode-RollbackPredicted, Fusion's "shared mode") offer alternatives. Most fighters integrate GGPO via a C# binding.


**Unreal**: no built-in rollback. Chaos physics is not deterministic across machines by default; rollback requires a custom deterministic simulation layer. Studios shipping rollback fighters in Unreal typically integrate GGPO at the gameplay layer and bypass the engine's replication system.


In all three engines, rollback is an application-level architecture, not an engine feature. The deterministic-simulation requirement is what limits engine support: a general-purpose physics engine can't easily guarantee bit-for-bit reproducibility across platforms, so genre-specific rollback implementations dominate.


## 27b.X Exercises


### Concept Check


**Q1.** What is rollback netcode?


Hint
Optimistically predict opponent inputs; replay simulation when corrections arrive.


**Answer:** Rollback netcode: each client runs the local simulation, applying its own inputs immediately. The opponent's input is predicted (usually "same as last frame"). The simulation advances optimistically. When the opponent's actual input arrives (after RTT), the simulation rolls back to that frame, the corrected input is applied, and the simulation replays forward.


The local player sees their own inputs at zero latency. The opponent's actions may briefly "ghost" when predictions are corrected, but the artifact is bounded by the RTT (typically 100-200 ms of ghosting).


**Q2.** Why does rollback require state serialization?


Hint
To restore previous states for replay.


**Answer:** Rolling back means restoring a previous game state and replaying from there. The system must save the state at every frame so it can be restored when a misprediction is detected.


State serialization (saving and restoring) must be fast (ideally a memcpy of a struct) and complete (everything needed to deterministically continue the simulation must be saved). For fighting games with small state (1-10 KB), this is trivial — memcpy of a few KB is microseconds.


For larger-state games (RTS, MMORPGs), state serialization is impractical per frame; rollback isn't used.


**Q3.** Why is rollback ideal for fighting games but not RTS games?


Hint
State size and player count.


**Answer:**
**Fighting games**: 2 players, small state (~10 KB), fast simulation (microseconds per frame). State serialization is trivial; replay is fast; prediction "same as last frame" is usually correct (inputs change slowly compared to frame rate).


**RTS games**: 8 players, large state (megabytes of unit positions, AI states), slow simulation (tens of ms per frame). State serialization is expensive; replay is slow; predicting 7 opponents' inputs is unreliable.


Rollback's math works for 2 players with small state. Anything bigger, the costs spiral.


### Application Problems


**Q1.** A fighting game runs at 60 FPS with 100 ms RTT. How many frames of history must rollback maintain?


Hint
RTT / frame time.


**Answer:** 100 ms / 16.67 ms = 6 frames. So 6 frames of history (or a few more for safety margin).


For higher-RTT players (200 ms), 12 frames. Modern rollback libraries typically maintain 8-15 frames of history, balancing between worst-case RTT and the cost of replay.


**Q2.** Why is the "ghost" artifact in rollback less noticeable than the "rubber-banding" in client prediction with server reconciliation?


Hint
What is the player looking at? Local character vs opponent.


**Answer:** The local player's inputs are always applied at zero latency in rollback (and in client prediction). The difference is in what corrections occur:


- **Client prediction (Ch 27a)**: corrections come from the server when the predicted state diverges from authoritative. The local character can rubber-band if the prediction was wrong.
- **Rollback (Ch 27b)**: corrections come from opponent's actual inputs differing from predicted. Only the opponent's actions can "ghost"; the local character is always responsive.


Players focus on their own character. Local character's responsiveness is the primary "feel." Opponent's slight ghosting is less salient.


This is why rollback feels more responsive than client prediction for the same RTT — the local character has no rubber-banding at all. The opponent has bounded ghosting.


**Q3.** A fighter game's state is 5 KB. The rollback maintains 10 frames of history. What's the total memory and per-frame serialization cost?


Hint
10 × 5KB = 50KB. Per-frame: 5KB memcpy.


**Answer:** Total memory: 50 KB. Trivial on any modern hardware.


Per-frame serialization cost: 5 KB memcpy ≈ 1.5 microseconds. Per-frame replay cost (if needed): up to 10 frames of simulation ≈ 1-10 ms depending on simulation complexity.


For fighting games, both are negligible. Rollback adds maybe 1-2% CPU overhead in the common case (no rollback per frame), bursting briefly during corrections.


### Think Deeper


**Q1.** Modern fighters (Street Fighter 6, Guilty Gear Strive) launched with rollback as the standard. What's changed since the 2000s when delay-based netcode was the norm?


Hint
Internet speeds, processor speed, player expectations, available libraries.


**Discussion:** Several factors:


1. **Internet speeds and latency improved**: average RTT for online fighters dropped from ~200 ms to ~50-80 ms in well-connected regions. Lower RTT means fewer rollback frames needed; better experience.


2. **Processor speeds improved**: rollback's replay cost is now negligible on modern CPUs. In the 2000s, an extra 1 ms of CPU per frame could matter.


3. **GGPO and ecosystem**: rollback libraries became available; developers didn't need to write the algorithm from scratch. The cost of adoption dropped.


4. **Player expectations**: the fighting-game community articulated very loudly that delay-based netcode was unacceptable. Skullgirls (2012) launched with GGPO rollback and set the new standard. Subsequent games that launched with delay-based got brutal reviews; players migrated to rollback titles.


5. **Esports**: organized competition requires online play that feels offline-quality. Rollback delivers; delay-based doesn't.


The cumulative effect: rollback became the expected default for any new fighter. Games launching without it (e.g., Street Fighter V at launch in 2016, before its rollback patch in 2020) faced years of community frustration.


The deeper insight: technology adoption is driven by player articulation, ecosystem availability, and competitive pressure. Rollback math was understood for decades; widespread adoption took the convergence of these factors.


**Q2.** Rollback is peer-to-peer (no server). How do fighters prevent cheating?


Hint
Determinism + state hashing.


**Discussion:** Cheating prevention in rollback fighters:


1. **Determinism + state hashing**: both clients run the same simulation. Periodically, they exchange state hashes. If divergent, one is cheating (or has a desync bug). Match ends.


2. **Input validation**: client only sends inputs (which directions, which buttons). Easy for the receiving client to validate. Cheats like "auto-block" require client-side modification of how inputs are interpreted, but the inputs themselves are public.


3. **Server-validated matchmaking**: even though gameplay is peer-to-peer, matchmaking and ranking happen on a server. Cheaters get reported; their ranks suffer.


4. **Replay verification**: gameplay can be replayed from inputs alone (lockstep-style). Anti-cheat systems analyze replays for suspicious patterns.


5. **Client integrity**: anti-cheat software (BattlEye, Easy Anti-Cheat) detects modified clients.


Fighters' cheating problem is smaller than FPS's because:


- The state is fully visible to both players (no "see through walls"-style cheats).
- Reaction time and execution skill are not improvable by simple cheats (need actual gameplay skill).
- The community is smaller and more interconnected; cheaters get banned quickly.


Still, anti-cheat is real work. Modern fighters layer multiple defenses; competitive play requires connection to authoritative servers for ranked matches.


## Chapter Summary


Rollback netcode optimistically predicts opponent inputs (usually "same as last frame"), simulates forward, and rolls back when actual inputs differ from predictions. The local player sees zero latency on their own actions; the opponent's actions may briefly "ghost" during corrections, bounded by RTT. Rollback requires fast state serialization, deterministic simulation, small state, and fast simulation — fighting games match these constraints exactly; RTS / MMO / FPS do not. The dungeon crawler ships with Chapter 27a's architecture; rollback is here as a comparative case study completing the picture.


---


## Layer V Recap — Time and the Network


**Physics integration (Chs 23a–23b)**:


- Forward Euler — pedagogical baseline; unstable on stiff systems; don't ship with it.
- Semi-implicit (symplectic) Euler — game-physics workhorse; update velocity first, then position with new velocity; conserves energy on average.
- Verlet — position-based; foundation of cloth, hair, particles, PBD.
- RK4 — high-order but non-symplectic; rare in games.
- Stability bound $\Delta t &#x3C; 2/\omega$
Fixed timestep + accumulator + spiral-of-death cap (Ch 23b) — the mathematical requirement, not a slogan.


**Interpolation (Ch 24)**:


- Lerp for positions, slerp for rotations, between previous and current physics ticks.
- Render at any rate (60 / 120 / 240 Hz) while physics stays at fixed 60 Hz.
- Special-case handling: teleports skip interpolation, freshly-spawned entities don't have a "previous" state.


**Networking (Chs 25–27b)**:


- Latency components: propagation + routing + queuing + processing (Ch 25).
- Lag compensation: server rewinds for the shooter's view time; cost = "hit around the corner" experience.
- Three architectures, each suited to a different genre:

**Lockstep** (Ch 26) — RTS gold standard. Deterministic simulation + input-only network. Bandwidth scales with player count, not world complexity. Input delay gated by slowest player.
- **Client prediction + server reconciliation** (Ch 27a) — FPS / action default. Zero local input lag; "rubber-banding" when prediction wrong. Server-authoritative.
- **Rollback** (Ch 27b) — Fighting-game gold standard. Optimistically predict opponent input; replay sim when corrected. Needs deterministic simulation + small state.


**Bug patterns to grep for**:


- "Platformer jump arc looks weird at certain frame rates" → variable timestep; switch to fixed (Ch 23b).
- "Springs explode under load" → forward Euler; use semi-implicit (Ch 23a).
- "Game stutters during physics-heavy scenes" → spiral of death; cap accumulator (Ch 23b).
- "Teleports look like sliding" → forgot to reset `prev_position` (Ch 24).
- "Multiplayer game desyncs in lockstep" → non-deterministic operation; audit for system-time reads, hash-map iteration, FP across CPUs (Ch 26).
- "Character rubber-bands every wall hit" → server reconciliation snapping instead of smoothing (Ch 27a).
- "Rollback desyncs after a few frames" → state serialization incomplete; expand serialized struct until hashes match (Ch 27b).


**The cross-layer thread**:


- Ch 21 PRNG determinism + Ch 23b fixed timestep + Ch 26/27a/27b architecture choices = the "deterministic-replayable game" stack.
- Ch 24 interpolation depends on Ch 1 lerp, Ch 11b slerp, and Ch 23b accumulator — three different layers converge here.
- The full dungeon-crawler ships with Ch 27a's architecture; Chs 26 and 27b are studied as comparative cases for genre fit.


---


## Book Conclusion


The book covered:


- **Layer I**: vectors, dot product, cross product, projection. The atomic units of game math.
- **Layer II**: matrices, homogeneous coordinates, composition, MVP pipeline, Euler angles vs quaternions. The transformation machinery of 3D rendering.
- **Layer III**: broad/narrow phase collision, AABBs, SAT, GJK, spatial partitioning, CCD. The collision toolkit.
- **Layer IV**: Dijkstra, A*, navmeshes, PRNGs, perceived randomness. AI navigation and randomness.
- **Layer V**: numerical integration, fixed timestep, interpolation, lag, lockstep, client prediction, rollback. Time and the network.


Throughout, the dungeon-crawler spine project tied the math to practice. The character that started as a knight walking on a 2D grid (Chapter 1) ends as a character in a 3D dungeon, fighting AI enemies that pathfind around obstacles, networking with 3 other players over the internet via client prediction with server reconciliation. Every chapter contributed to that project.


The signature stance remained: math is not the obstacle between you and game development. It's the lens that makes engines stop being black boxes. The 27 chapters have built that lens. Every chapter showed what engines (Unity, Unreal, Godot) do with the math — the "Boxed vs Built" perspective. You should now be able to read any engine's documentation, source code, or shader without intimidation, recognizing the math behind the API.


Further reading: Eric Lengyel's *Mathematics for 3D Game Programming* and *Foundations of Game Engine Development* for reference depth. Christer Ericson's *Real-Time Collision Detection* for the deep dive on Layer III. Glenn Fiedler's Gaffer-on-Games articles for further networking depth (Layer V). Gino van den Bergen for GJK depth (Chapter 15). 3Blue1Brown's quaternion videos for an alternative geometric intuition (Chapter 11a).


The math has been taught. The dungeon crawler has shipped. The black boxes have been opened. Now go make games.


**Next reading (Ch 27b)**: GGPO design notes (originally by Tony Cannon) plus the Street Fighter V rollback rollout writeups (Yann Cosse / Capcom dev blogs) — the lineage of modern fighter rollback netcode from its 2006 inception to current production.


---

© Socratopia — socratopia.app← PreviousChapter 27a: Client Prediction and Server Reconciliation — The FPS DefaultNext →Glossary — Math for Game Developers•*And this is the last real chapter — want to talk through why the dungeon crawler chose NOT to use rollback, and walk back through all five layers of math from vectors to networking one last time together?

Download FreeSocratopia · No reading required · No language barrier

---

# Glossary — Math for Game Developers


Terms used repeatedly across the book, with a one-line definition and the chapter where the concept is introduced. Use this for quick reference or as a re-reading map.


---


**A*** (Ch 19) — Pathfinding algorithm: Dijkstra modified by adding a heuristic estimate of remaining cost to the goal, so the search is directed toward the goal instead of expanding in all directions.


**AABB** (Ch 12, 13) — Axis-aligned bounding box. A rectangular box whose edges are parallel to the coordinate axes; tested for overlap via interval comparison on each axis. The standard broad-phase bounding volume.


**Accumulator** (Ch 23b) — The "leftover real time" counter that drives the fixed-timestep pattern. Whenever it exceeds the physics dt, one physics step runs; the remainder gives the interpolation alpha.


**Admissible heuristic** (Ch 19) — A heuristic $h(n)$
**Affine transformation** (Ch 7) — A linear transformation plus a translation. Encoded as a 4×4 matrix with the homogeneous trick (translation column on the right, $(0,0,0,1)$
**Bag draw** (Ch 22) — Sample without replacement until the bag is empty, then refill. Used in Tetris (7-bag), card games, and anywhere "guaranteed variety" is preferred over true randomness.


**BVH** (Ch 12, 16) — Bounding Volume Hierarchy. Binary tree whose internal nodes are AABBs containing all descendant objects' AABBs. The modern standard broad-phase structure for physics.


**CCD** (Ch 17) — Continuous Collision Detection. Tests whether two shapes' swept volumes overlap during a time step (not just at the endpoints), preventing tunneling.


**Clip space** (Ch 9b) — The post-projection coordinate space where the visible region is a cube $[-1, 1]^3$
**Conservative advancement** (Ch 17) — Iterative CCD method: at each step, use the current distance between shapes and their max relative speed to safely advance time; query distance again; repeat until contact or end of step.


**Consistent heuristic** (Ch 19) — Stronger property than admissibility: $h$
**Cross product** (Ch 3) — 3D: takes two vectors, returns a third perpendicular to both with magnitude equal to the parallelogram area. 2D pseudo-cross: scalar $a_x b_y - a_y b_x$
**Determinism** (Ch 21) — Property that same inputs produce same outputs. Required for replays, lockstep multiplayer, bug reproduction. Achieved via deterministic PRNG + fixed timestep + no platform-dependent operations.


**Dijkstra's algorithm** (Ch 18) — Single-source shortest-path graph search using a priority queue ordered by known cost from the start. Generalizes BFS to weighted (non-negative) edges.


**Dot product** (Ch 2) — Takes two vectors, returns one scalar $\sum a_i b_i = |\mathbf{a}||\mathbf{b}|\cos\theta$
**EPA** (Ch 15) — Expanding Polytope Algorithm. Companion to GJK: given an overlap-confirming GJK simplex, iteratively expands a polytope to find the contact normal and penetration depth.


**Euler angles** (Ch 10) — Three-parameter rotation representation (yaw, pitch, roll). Intuitive but suffers from gimbal lock at certain configurations; not used as the primary runtime representation in modern engines.


**Fixed timestep** (Ch 23b) — Physics integration with a constant $\Delta t$
**FOV / Field of view** (Ch 9b) — Angular extent of the camera's visible region (vertical or horizontal). Defines the perspective frustum's opening.


**Forward Euler** (Ch 23a) — Simplest integrator: $\mathbf{p}_{t+\Delta t} = \mathbf{p}_t + \Delta t \mathbf{v}_t$
**Funnel algorithm** (Ch 20) — Post-process for A* on a navmesh: turns a sequence of polygons into a smooth path of waypoints. Uses 2D orientation tests (pseudo-cross from Ch 3) to maintain a wedge through the remaining polygons.


**Gimbal lock** (Ch 10) — Singularity in Euler-angle rotation when the middle angle reaches $\pm 90°$
**GJK** (Ch 15) — Gilbert-Johnson-Keerthi algorithm. Convex-shape overlap detection using only the shapes' support functions; iteratively builds a simplex in the Minkowski difference and tests for origin containment.


**Heuristic** (Ch 19) — In A*, an estimate of remaining cost from a node to the goal. Must be admissible (never overestimate) to guarantee optimality.


**Homogeneous coordinates** (Ch 7) — Embedding of 3D space into 4D with extra coordinate $w = 1$
**Inverse** (matrix, Ch 6; quaternion, Ch 11b) — The transform that undoes another transform: $M M^{-1} = I$
**Lag compensation** (Ch 25, 27a) — Server rewinds historical player positions to the time a shot was fired, so the hit check is consistent with what the shooter saw. Cost: "hit around the corner" experience for the target.


**LCG** (Ch 21) — Linear Congruential Generator. Simplest PRNG: $x_{n+1} = (a x_n + c) \mod m$
**Lerp** (Ch 24) — Linear interpolation: $(1-t) a + t b$
**LookAt** (Ch 9a; 8.X) — Function that builds a view (or camera) rotation matrix from a camera position, target, and world-up reference.


**Magnitude** (Ch 1) — Length of a vector: $\sqrt{\sum v_i^2}$. Use squared magnitude in comparisons to avoid the square root.

---