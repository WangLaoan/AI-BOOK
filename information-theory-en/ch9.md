# Chapter 9: Information Geometry and Other Divergences


KL divergence is the most important divergence in information theory, but it is not the only one. Different applications call for different notions of "distance" between probability distributions. Total variation is natural for hypothesis testing. Wasserstein distance underlies optimal transport and modern generative models. Hellinger distance arises in statistics. $\chi^2$
This chapter surveys the main divergences, develops the **f-divergence** framework that unifies many of them, sketches the **Wasserstein distance** and its connection to optimal transport, and outlines **information geometry** — the view that distributions form a Riemannian manifold whose local distance is given by the Fisher information metric.


The AI angle is the rise of Wasserstein distances in modern generative modeling: Wasserstein GANs by Arjovsky and collaborators in 2017 showed that distance choice has profound consequences for training stability and gradient quality, and the broader field of optimal transport has emerged as a major tool in modern ML.


## 9.1 Total Variation Distance


We met total variation in Chapter 8 in the context of Pinsker's inequality. Recall:


$\delta(p, q) = \frac{1}{2} \sum_x |p(x) - q(x)| = \max_{A \subseteq \mathcal{X}} |p(A) - q(A)|.$