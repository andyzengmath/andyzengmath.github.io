---
layout: post
title: How far is the identity from a smoothing operator?
date: 2026-12-22 00:30:00-0500
description: On the circle the distance is exactly one. Why can a homotopy equivalence still descend from a single Banach completion?
tags: math functional-analysis dg-categories differential-geometry
categories: math
---

Take a function $v$ in the Sobolev space $H^j(S^1)$ on the circle, with $j\geq 2$ an integer. Keep only the Fourier modes with $\lvert n\rvert\leq m$. The resulting trigonometric polynomial $P_m v$ is smooth, and it converges to $v$ in the $H^j$ norm as $m$ increases.

Now let me choose $v$ _after_ you tell me $m$. I take the mode of frequency $m+1$ and normalize it to have norm one. Your cutoff $P_m$ sends it to zero. In operator norm on $H^j(S^1)$,

$$
\lVert 1-P_m\rVert=1
$$

for every $m$. Could a more careful way of smoothing get the error below one?

## A lower bound for every smoothing operator

Write $B=H^j(S^1)$. Suppose $T$ is any continuous linear map from $B$ into $C^\infty(S^1)$. Viewed as an operator on $B$, it factors through

$$
H^{j+1}(S^1)\longrightarrow H^j(S^1).
$$

This inclusion is compact. The extra derivative makes the high-frequency tail uniformly small on the unit ball of $H^{j+1}$. Thus $T$ is compact too.

The normalized Fourier modes $v_n$ form an orthonormal sequence in $B$. They tend weakly to zero, so $\lVert T v_n\rVert$ tends to zero. It follows that

$$
\lVert 1-T\rVert
\geq \lim_{n\to\infty}\lVert v_n-Tv_n\rVert=1.
$$

The Fourier cutoffs already achieve the best possible error. [Example 8.1, pages 10–11](https://hexagonmath.org/pdf/2612.05664v1#page=10)

## Where the identity goes in the complex

This issue comes up in the last step of Patrick Antweiler and Jonathan Block's argument for perfectness. Suppose I have a curved module $P$, a cohesive model $R$, and a homotopy equivalence between them after passing to one Banach completion. Can I recover the equivalence over the original Fréchet algebra? [Proposition 2.5.2, pages 18–19](https://arxiv.org/pdf/2610.01945v1#page=18)

In my new preprint I compare the complexes of maps before and after completion. The identity operator above shows exactly where an argument by norm approximation can run into trouble. [_Homotopy descent through shifted Banach completions for curved modules_](https://hexagonmath.org/2612.05664v1)

Take $A$ to be the de Rham algebra of the circle. Form the free module $P$ on the Banach space $B$ in degree zero, with differential acting on the form coefficients. A degree-zero map from $P$ to $A$ is determined by where it sends the generators. Over the smooth algebra that is a continuous linear map $B\to C^\infty(S^1)$. At level $j$ it is a bounded map $B\to H^j(S^1)$.

Here is where the differential matters. It sends a degree-zero operator $T$ to the map

$$
v\longmapsto d(Tv).
$$

Apply this to the identity on $B$ and evaluate at $\sin t$. The answer is $\cos t\,dt$. The very operator we failed to approximate has nonzero differential. In this example the closed degree-zero maps take values in the constants, which are already smooth.

## Why the completion is shifted

Differentiation sends $H^j$ functions to $H^{j-1}$ one-forms. So I use different Sobolev orders for the two degrees. More generally, if $A$ is a curved differential graded Fréchet algebra in degrees $0,\ldots,N$, I take the completion of $A^q$ at index $j-q$. I call the resulting algebra $A_j$.

Curvature allows a module differential to square to multiplication by a fixed element $c$. For a degree-$n$ graded module map $u$ from $P$ to $Q$ the differential is

$$
Du=d_Q u-(-1)^n u d_P.
$$

Squaring gives the difference between the two actions of $c$, which cancel. So we really do have a complex of maps.

Suppose the regularizing parametrix, compatible smoothing operators and multiplication estimates in Assumption 2.1 share a starting index $b$. The shift explains the bound $j\geq b+N$. Even the top degree then has index at least $b$. [The coefficient assumptions, page 2](https://hexagonmath.org/pdf/2612.05664v1#page=2)

For every such $j$, Theorem 2.3 gives a continuous chain homotopy equivalence

$$
\operatorname{Hom}_A(P,Q)
\longrightarrow
\operatorname{Hom}_{A_j}(P_j,Q_j).
$$

For a cohesive module, the underlying graded module is a direct summand of a finite graded-free module. The two lines in my previous post give small examples. [Two flat connections on the same line]({% post_url 2026-12-21-cohesive-k-theory %})

The theorem also allows a graded-free module on Banach spaces in finitely many degrees. The Banach spaces can be infinite dimensional, as in the circle example. We can take either type of module on each side of a map. [Theorem 2.3 and Corollary 2.4, page 3](https://hexagonmath.org/pdf/2612.05664v1#page=3)

## Coming back from one level

I describe a smooth map by the compatible family of bounded maps it gives at all levels. The proof lifts one level at a time. The circle example suggests where to estimate the error. Give up one derivative and the Fourier tail becomes small in operator norm. In the general construction I choose the smoothing at step $n$ so that, one level down, the corresponding homotopy term has norm at most $2^{-n}$. These terms can be summed at every fixed level. [Proposition 4.2, pages 5–6](https://hexagonmath.org/pdf/2612.05664v1#page=5)

Now start with inverse homotopy classes of maps between $P_j$ and $R_j$. Surjectivity on degree-zero cohomology lifts both classes. Their two composites become the identity classes after completion. Injectivity on the two endomorphism groups tells us that the composites were already the identity classes over $A$.

This gives the final descent step once the cohesive model and the completed equivalence are in hand. The threshold for $j$ depends only on the coefficient data, so we can choose the level before choosing the model. [Descent, page 10](https://hexagonmath.org/pdf/2612.05664v1#page=10) · [Application, page 12](https://hexagonmath.org/pdf/2612.05664v1#page=12)

## What Lean verified

Write $\pi_j$ for extension of scalars. Under Assumption 2.1, Lean 4 verifies Theorem 2.3 for every $j\geq b+N$. Starting with the two smooth modules, the proof constructs a continuous chain homotopy inverse $F$ and both homotopies. On the full completed Hom complex with differential $D_j$, the homotopy $H_j$ satisfies

$$
u-\pi_j F(u)=D_j H_j(u)+H_j(D_j u).
$$

If $u$ is closed, $\pi_j F(u)$ represents the same class as $u$. Now take $u$ to be the identity block in the circle example. A map of degree $-1$ must vanish on the degree-zero generators because $A_j^{-1}=0$. So $H_j(u)=0$ and the entire error comes from $H_j(D_j u)$. [The two homotopy identities](https://github.com/andyzengmath/math-research-lean-formalization/blob/1fb3ae96308465f88fb4db8def95379d0a244e3a/hom-descent-paper/HomDescent/Basic.lean#L35) · [Hom comparison](https://github.com/andyzengmath/math-research-lean-formalization/blob/1fb3ae96308465f88fb4db8def95379d0a244e3a/hom-descent-paper/HomDescent/CornerDescent.lean#L89)

Lean checks the distance bound using weighted Fourier sequences. Write $\iota$ for the inclusion of level $j+1$ into level $j$. For every bounded linear map $S$ in the opposite direction, Lean proves $\lVert 1-\iota S\rVert\geq 1$. I use the classical Fourier description of $H^j(S^1)$ to interpret this estimate on the circle. [Fourier estimate](https://github.com/andyzengmath/math-research-lean-formalization/blob/1fb3ae96308465f88fb4db8def95379d0a244e3a/hom-descent-paper/HomDescent/Examples.lean#L543)

Suppose $f_j\colon P_j\to R_j$ and $g_j\colon R_j\to P_j$ are homotopy inverses. Lean verifies Corollary 2.4 by constructing homotopy inverses $f$ and $g$ over $A$ with $\pi_j f\simeq f_j$ and $\pi_j g\simeq g_j$. This includes the case of a graded-free module $P$ with Banach fibers and a cohesive module $R$. [Cohesive summands](https://github.com/andyzengmath/math-research-lean-formalization/blob/1fb3ae96308465f88fb4db8def95379d0a244e3a/hom-descent-paper/HomDescent/Cohesive.lean#L111) · [Same-level descent](https://github.com/andyzengmath/math-research-lean-formalization/blob/1fb3ae96308465f88fb4db8def95379d0a244e3a/hom-descent-paper/HomDescent/CornerDescent.lean#L96)

All 115 modules built with Lean 4.37.1. Kernel replay checked 5,505 safe declarations, including private proofs. The axiom audit covered 5,347 exported declarations and found only `propext`, `Classical.choice` and `Quot.sound`. [Lean sources and verification details](https://github.com/andyzengmath/math-research-lean-formalization/tree/main/hom-descent-paper)

I used AI tools in developing the proofs and writing the paper. OpenAI Codex checked references, revised the exposition and wrote the Lean formalization. During the review coordinated by Xean through Microsoft 365 Copilot, a separate proof reconstruction brought out a missing example. Example 3.2 now gives a transition map with a nonzero kernel. Human review covers part of the argument. [Provenance for hexagon:2612.05664v1](https://hexagonmath.org/2612.05664v1#files)
