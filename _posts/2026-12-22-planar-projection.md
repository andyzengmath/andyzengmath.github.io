---
layout: post
title: Two functions on the plane and a hundred relations
date: 2026-12-22 04:20:00-0500
description: How a family of smooth solutions to one equation detects nonflatness of the projection from three-dimensional space onto the plane.
tags: math smooth-functions commutative-algebra differential-geometry
categories: math
---

Give me a hundred vectors in $\mathbb R^2$. I can pick at most two of them and write all the others as linear combinations.

Now let the vectors vary smoothly with a point $X=(t,z)$ in the plane. Each vector is a pair of smooth functions $(u,v)$ satisfying the same equation

$$
a_1(X)u(X)+a_2(X)v(X)=0.
$$

I call such a solution a _relation_ between $a_1$ and $a_2$. How many relations do I need to generate the hundred using smooth functions as coefficients? I can choose my generators from all the solutions of the equation. I can even shrink the neighborhood of the origin as much as I like.

For a suitable choice of the equation and the hundred solutions, the answer is a hundred. [Lemma 2, page 2](https://arxiv.org/pdf/2612.35466#page=2)

In my new preprint I use this observation to show that pulling back smooth functions along $(t,z,y)\mapsto(t,z)$ gives a nonflat map of ordinary rings. [_Nonflatness of the planar coordinate projection_, arXiv:2612.35466](https://arxiv.org/abs/2612.35466)

## Why even two can be necessary

Take a smooth function $\delta(z)$ positive on a sequence of open intervals approaching zero and zero in the gaps between them. Choose a smooth $\gamma(z)$ with $\delta\gamma=0$ and $\gamma(z_j)>0$ at points $z_j$ in the gaps tending to zero.

The equation $tu=\delta(z)v$ has two solutions

$$
h_0=\begin{pmatrix}0\\ \gamma(z)\end{pmatrix},
\qquad
h_1=\begin{pmatrix}\delta(z)\\ t\end{pmatrix}.
$$

Wherever $\gamma$ is nonzero, both vectors lie on the vertical axis. Everywhere else $h_0$ is zero. At each point one vector suffices. Could both be smooth multiples of a single solution $c=(p,q)$?

On every interval where $\delta>0$, setting $t=0$ forces $q(0,z)=0$. By continuity $q(0,0)=0$.

Now look in the gaps. At $(0,z_j)$ the second component of $h_0$ is positive, so $q(0,z_j)$ must be nonzero. If $h_1=g c$, its second component gives $t=gq$. At $(0,z_j)$ this forces $g(0,z_j)=0$, hence $g(0,0)=0$ too.

Both factors of $gq$ vanish at the origin. By the product rule $\partial_t(gq)(0,0)=0$. The equation $t=gq$ requires that same derivative to be one.

## One more derivative, one more generator

For any positive integer $m$ I can force $m+1$ generators. To get a hundred I take $m=99$. I use the equation

$$
t^m u=\left(\sum_{k=1}^m t^{m-k}\delta_k(z)\right)v.
$$

The $\delta_k$ are nonnegative, and at most one is positive at any given $z$. Wherever $\delta_k(z)>0$, I can cancel powers of $t$ for $t\ne 0$ and extend by continuity to get $\delta_k(z)v=t^k u$. So $v$ and its first $k-1$ derivatives in $t$ vanish at $t=0$. This condition persists at limit points in $z$.

I start with a sequence converging to zero, put a sequence converging to each of its points, and repeat. Call the isolated points layer zero. Remove them and call the new isolated points layer one. I continue up to layer $m$, the origin. I place the intervals where $\delta_k>0$ so that among these points they accumulate exactly on layers $k$ and higher.

On layer $q$, every solution therefore satisfies $\partial_t^i v(0,z)=0$ for $i < q$. I choose solutions $h_q$ with second components $t^q\gamma_q(z)$, where $\gamma_q$ is positive on layer $q$ and $\gamma_q\delta_k=0$ for $k>q$. This last condition makes the right side of the equation divisible by $t^m$.

Suppose $N$ solutions generate $h_0,\ldots,h_m$. Write the coefficients in a matrix with $N$ rows, one column for each $h_j$. On layer zero, the second components at $t=0$ give a nonzero multiple of $(1,0,\ldots,0)$ in the row space of this matrix. Deleting the first column drops its rank by one. The bound of $N-1$ passes to layer one because all minors of size $N$ vanish in the limit.

On layer one I take a $t$-derivative. Each time I differentiate a coefficient, it multiplies a vanishing second component. Of the remaining solutions $h_1,\ldots,h_m$, only $h_1$ has a second component with nonzero first derivative there. So I can repeat the argument. On layer $q$ I take $q$ derivatives, and the same reasoning gives another rank drop. In the end I need $N\geq m+1$. [The construction and rank argument, pages 2–4](https://arxiv.org/pdf/2612.35466#page=2)

## A hundred is still finite

Over an interval, one finite list of relations on the base suffices for a whole smooth family of relations. To see what goes wrong over the plane, I need a single family for which every finite list is too short. [One finite list of relations for every parameter]({% post_url 2026-12-22-interval-flatness %})

For each $n\geq 1$ I shrink the example requiring $n+1$ generators into a disk centered at $(2^{-n},0)$. I choose the disks disjoint and use cutoffs equal to one near their centers. Multiplying by small positive constants lets me make all derivatives through order $n$ smaller than $2^{-n^2}$ on the $n$th disk.

Adding the rows from all the disks gives me one smooth row $a=(a_1,a_2)$ on the plane. I list the solutions from the successive disks as $f_1,f_2,\ldots$. Each satisfies $af_j=0$. Every neighborhood of the origin contains entire disks demanding arbitrarily many generators. [Section 3, pages 4–5](https://arxiv.org/pdf/2612.35466#page=4)

I use the extra coordinate $y$ to turn this list into one smooth family. Center a smooth bump $\beta_j$ of height one at $y_j=1/(j+1)$, with the bumps supported in disjoint intervals. Set

$$
b(X,y)=\sum_{j\geq 1}\beta_j(y)f_j(X).
$$

I use widths proportional to $(j+1)^{-2}$. Each derivative in $y$ costs a factor of order $(j+1)^2$. By the end of disk $n$ I've listed only $O(n^2)$ solutions, so the bound $2^{-n^2}$ beats every power of $j$ for each fixed derivative order. This makes $b$ smooth even at $y=0$. It satisfies $ab=0$ and $b(X,y_j)=f_j(X)$. [The sampling formula, page 5](https://arxiv.org/pdf/2612.35466#page=5)

## What the tensor product sees

Consider the pullback

$$
A=C^\infty(\mathbb R^2)\longrightarrow B=C^\infty(\mathbb R^3).
$$

Put $I=(a_1,a_2)$ in $A$. Flatness would preserve the injection $I\hookrightarrow A$ after tensoring with $B$. This would make multiplication $I\otimes_A B\to B$ injective. Write $b_1,b_2$ for the components of $b$. Since $ab=0$, multiplication sends

$$
\tau=a_1\otimes b_1+a_2\otimes b_2\in I\otimes_A B
$$

to zero. Could $\tau$ already be zero in the tensor product?

Let $K$ be the module of solutions of $ac=0$ on the plane. Tensoring the exact sequence $K\to A^2\to I\to 0$ with $B$ shows that $\tau=0$ would put $b$ in the image of $K\otimes_A B\to B^2$. Every element of the ordinary tensor product is a finite sum of simple tensors. So for some finite $N$ I would have

$$
b(X,y)=\sum_{i=1}^N c_i(X)g_i(X,y),\qquad c_i\in K.
$$

Set $y=y_j$. The same $N$ columns would generate every $f_j$. The disk requiring $N+1$ generators rules this out. So $\tau$ is a nonzero element of the kernel.

For the global map, two generators for $I$ are the minimum. A lemma of Pelle Steffens gives injectivity for every principal ideal. [Theorem 1 and the principal ideal case, pages 1–2](https://arxiv.org/pdf/2612.35466#page=1)

## Each sample has zero germ

Pick any one $f_j$ and I can shrink the neighborhood of the origin until I miss its disk entirely. In other words, the germ of each $f_j$ at the origin is zero. How can the same argument show that pullback on smooth germs is nonflat?

A finite expression for $b$ as a germ would hold on some product $V\times(-\varepsilon,\varepsilon)$ around the origin. I have to choose $V$ _before_ I substitute $y=y_j$. For large enough $n$, the entire $n$th disk lies in $V$, all its sample points satisfy $y_j < \varepsilon$, and $n+1>N$. The same $N$ columns would have to generate all $n+1$ solutions there.

The same argument works if I shrink only the base and keep the whole real fiber. Then every sample is available from the start. [Proof of Theorem 1, pages 5–6](https://arxiv.org/pdf/2612.35466#page=5)

## What Lean verified

The Lean proof builds one smooth row with layers of every depth. Suppose I choose 99 candidate generators and a product neighborhood of the origin where I claim they work. Inside its fiber interval I can still pick a hundred values of $y$ for which even the second coordinates of the sampled relations require a hundred generators. The same argument works for every $N$ by taking $N+1$ samples. [The lower bound](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Planar/Frames.lean#L130) · [Choosing the samples](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Planar/Frames.lean#L187)

Lean checks the step from samples to tensors in both directions. The class $\tau$ vanishes exactly when $b$ has a finite expression in base relations. This gives a nonzero class killed by multiplication for global functions, for germs at the origin and for germs along the whole real fiber. The principal ideal test shows why two generators are necessary in the global case. [Tensor criterion](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Relations.lean#L83) · [All three pullbacks](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Planar.lean#L81) · [Principal ideals](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Division/Projection.lean#L71)

All 419 modules in the four-paper library built with Lean 4.37.1. Kernel replay checked 6,126 distinct declarations, including every theorem. [Lean sources and verification details](https://github.com/andyzengmath/math-research-lean-formalization/tree/main/submersion)

I used AI tools to explore proofs, check references and edit the paper. OpenAI Codex wrote the Lean formalization. [Acknowledgments, page 6](https://arxiv.org/pdf/2612.35466#page=6)
