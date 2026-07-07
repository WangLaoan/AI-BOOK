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