---
layout: post
title: Following the flattest plane on S² × S²
date: 2026-12-20 14:00:00-0500
description: How a rotation along a flat torus helps track the plane of least sectional curvature as the metric changes.
tags: math differential-geometry sectional-curvature
categories: math
---

Suppose I start with a metric of nonnegative sectional curvature. I perturb it and check every plane that was flat. Each one now has positive curvature. Have I made the minimum positive?

Consider the function $F_r(s)=(s-r)^2$. At $r=0$ the minimum occurs at $s=0$. As soon as I change $r$, the value at the old minimum rises to $r^2$. The minimum itself is still zero. It has moved to $s=r$.

For sectional curvature, both the point on the manifold and the two-dimensional plane in its tangent space can move. Hopf asked whether $S^2\times S^2$ admits a metric with positive sectional curvature on every plane at every point. Simon Brendle and Pei-Ken Hung gave an affirmative answer in [their paper](https://arxiv.org/abs/2608.19068v2).

My new preprint on Hexagon proposes a different construction. I use a rotation to follow the moving plane near a flat torus. [_Positive sectional curvature on S² × S² via a rotation commutator_](https://hexagonmath.org/2612.04966v1)

## From many flat tori to one

Pick a great circle on each round sphere. Moving around the first circle gives one tangent direction, and moving around the second gives another. In the product metric these directions span a plane of zero sectional curvature. The two circles together trace out a flat torus.

My starting metric comes from the Cheeger deformation for the diagonal action of $\mathrm{SO}(3)$, which rotates the two spheres together. Choose an axis through the origin in $\mathbb R^3$ and take the great circle perpendicular to that axis on each sphere. As the axis varies, the tangent planes of these tori give all the flat planes of the Cheeger metric.

The first deformation in the paper, with parameter $\tau$, singles out the product of the two equators. In Theorem II this torus is flat and totally geodesic for the metric $g_\tau$. Its tangent planes are the only planes of zero curvature.

## A rotation that depends on longitude

Changing the metric within the torus gives a first variation of curvature that integrates to zero. Any first-order gain in one region comes with a loss elsewhere.

The second fundamental form measures how the torus bends in the surrounding four-manifold. It starts at zero because the torus is totally geodesic. Bending the torus contributes to the Gauss equation at second order, just when the motion of the minimizing plane also starts to matter.

Write $u$ and $v$ for the two longitudes. A simultaneous infinitesimal rotation about an equatorial axis gives a normal field $f$ along the torus. Let $J_\tau f$ denote the first variation of the second fundamental form when the torus moves in the direction $f$.

I want the amount of rotation to depend on $u$. After one trip around the first equator, the expression $uf$ picks up an extra $2\pi f$. The deformation uses the commutator

$$
[J_\tau,u]f=J_\tau(uf)-uJ_\tau f.
$$

Both terms on the right pick up exactly $2\pi J_\tau f$. The difference gives a single well-defined tensor on the torus.

## Following the minimum

The second deformation has the form $g_{\tau,r}=g_\tau+r p_\tau+r^2q_\tau$. I choose $p_\tau$ so that the first variation of the second fundamental form is $[J_\tau,u]f+\tau^2 W$.

To track a nearby plane, keep the tangent direction along the second equator and tilt the first by $-rL$, where $L$ generates the rotation. This plays the role of shifting $s$ by $r$ in the opening example. Up to the choice of axis, this is the plane used by Xiaolong Li and Peter Petersen in [equation (6.3)](https://arxiv.org/pdf/2612.08424v1#page=15).

The correction $W$ has to satisfy two equations. One controls how the curvature changes as we tilt the axis of the great circles. The other controls the curvature at the displaced plane. A single tensor built from $\sin(v-u)$ and $\sin(2(v-u))$ solves both. [Lemma 5.3, page 14](https://hexagonmath.org/pdf/2612.04966v1#page=14)

For sufficiently small $\tau>0$ and $0 < \lvert r\rvert \leq c_0\tau^4$, Theorem I states the uniform estimate

$$
\min_\pi \sec_{g_{\tau,r}}(\pi)
=\frac{8}{9}r^2\tau^3+O(r^2\tau^4).
$$

Here $\pi$ ranges over all tangent two-planes at all points. The factor $r^2$ in the error matters. Even as $r$ approaches zero, the error stays smaller than the leading term by a factor of order $\tau$. I would especially welcome an independent reading of the argument that makes this bound uniform. [Section 6, pages 15–17](https://hexagonmath.org/pdf/2612.04966v1#page=15)

I directed the project and supplied the earlier notes. OpenAI Codex helped develop the construction and proofs and drafted the manuscript. Xean coordinated checks of the case $r=\tau^{15}$. Lean verified selected identities and a conditional deduction in that case. The global geometric argument and the full two-parameter estimate await independent expert review. [Provenance for hexagon:2612.04966v1](https://hexagonmath.org/2612.04966v1#files)
