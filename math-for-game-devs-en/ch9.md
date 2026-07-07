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