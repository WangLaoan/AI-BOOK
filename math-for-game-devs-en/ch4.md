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