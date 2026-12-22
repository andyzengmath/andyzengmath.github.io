---
layout: post
title: Why four smooth squares suffice on an interval
date: 2026-12-22 00:35:00-0500
description: How to join two representations of a nonnegative function while keeping their squared length exact, even near zeros of infinite order.
tags: math smooth-functions analysis matrix-factorization
categories: math
---

Suppose I have two smooth square roots of the same function on overlapping intervals. On the overlap one is $1$ and the other is $-1$. If I average them at the midpoint, I get zero. I was trying to take the square root of $1$.

Give me a second coordinate and I can move along the unit circle from $(1,0)$ to $(0,-1)$. As $\theta$ goes from $0$ to $\pi/2$, the pair $(\cos\theta,-\sin\theta)$ keeps squared length one throughout the transition.

In my new preprint I use this idea to answer a question raised by Lyudmila Korobenko and Eric Sawyer. Can every nonnegative smooth function on the real line be written as a finite sum of squares of smooth functions? [Their question, pages 1–2](https://arxiv.org/pdf/2107.12840v4#page=1)

I get four squares on any open real interval. If $f$ is the given function, then

$$
f=u_1^2+u_2^2+u_3^2+u_4^2,
$$

where each $u_i$ is smooth and vanishes to infinite order wherever $f$ does. [_Smooth sums of squares and rank-one matrix curves_](https://hexagonmath.org/2612.05692v1)

## Why change the number of derivatives?

The corner in $\sqrt{x^2}=\lvert x\rvert$ is easy to fix. Take $x$ as the signed root. More generally, near a zero of finite order a nonnegative smooth function has the form $x^{2r}b(x)$ in a centered coordinate, with $b(0)>0$. Then $x^r\sqrt{b(x)}$ works.

At a flat zero, the value and every derivative vanish. Georges Glaeser constructed a smooth function, positive away from one flat zero, for which every square root fails to be $C^2$. [Glaeser's example, pages 206–207](https://www.numdam.org/item/AIF_1963__13_2_203_0/)

Jean-Michel Bony proved that for each positive integer $m$, a nonnegative $C^{2m}$ function on an interval is a sum of two $C^m$ squares. For smooth $f$ I can ask for a hundred derivatives, then a thousand. Each time I may get a new pair of functions. [Bony's Theorem 1](https://www.numdam.org/item/BSMF_2005__133_4_619_0/)

I use that freedom. I ask for more derivatives as I get closer to the flat zeros.

## Two pairs on an overlap

Let $E$ be the closed set of flat zeros. Think first of $E$ as a single point. Around it I choose successively smaller shells, with only neighboring shells overlapping. On shell $m$ I start with Bony's pair $v_m$. Since its squared length is $f$, all its derivatives through order $m$ vanish at the flat zero. I can choose the shell close enough to that point to make those derivatives small.

I still need a smooth pair on the shell itself. Lemma 2.3 lets me approximate $v_m$ as closely as I like through order $m$, keeping the squared length exactly equal to $f$. Near a finite-order zero, the proof first matches the Taylor data using a signed root. Away from the zeros I can smooth the direction and rescale it to unit length. [Lemma 2.3, pages 5–7](https://hexagonmath.org/pdf/2612.05692v1#page=5)

Call the smooth pairs on two adjacent shells $v$ and $w$. I let $\theta$ vary smoothly from $0$ to $\pi/2$ across their overlap and use the four coordinates of

$$
(\cos\theta\,v,\ \sin\theta\,w).
$$

The squared length is $f\cos^2\theta+f\sin^2\theta=f$. The two directions can be completely unrelated. By the time I reach the next overlap, the first two coordinates are free again.

## Reusing four coordinates infinitely often

I put the even shells in the first pair of coordinates and the odd shells in the last pair. Supports of the same parity are disjoint. This is where the number four comes from.

There is a cost to making the transitions on ever shorter intervals. Write $d$ for distance to $E$. A derivative of order $j$ of a cutoff can grow like $d^{-j}$. On shell $m$ the smooth pair has derivatives of order $i\leq m$ bounded by a constant times $d^{m-i}$. The product rule leaves a bound of order $d^{m-k}$ for the derivative of order $k$ of the product.

Fix $k$ and any power $N$. Close enough to $E$, only shells with $m\geq k+N$ occur. The $k$th derivative then decays at least as fast as $d^N$. This lets me extend all four functions by zero across $E$. For a general closed set of flat zeros the proof uses a smooth substitute for distance on each complementary interval. [Theorem 2.4, pages 7–9](https://hexagonmath.org/pdf/2612.05692v1#page=7)

## A moving pair of directions

The matrix question in the paper also involves a choice of how to distribute a scalar. Write a smooth real rank-one matrix curve on $0 < x < \delta$ as $F=h n m^{\mathsf T}$, where $h>0$ and $n,m$ are unit vectors. To write $F=ab^{\mathsf T}$, I can set $a=\alpha n$ and $b=\beta m$ for any two amplitudes with $\alpha\beta=h$.

If $n$ turns quickly, the term $\alpha n^\prime$ in $a^\prime$ favors a small $\alpha$. What if $m$ is turning quickly too? Projecting $F^{\prime\prime}$ perpendicular to $n$ on the left and to $m$ on the right leaves exactly $2h\,n^\prime(m^\prime)^{\mathsf T}$. Thus the second derivative controls the two speeds together. [Proposition 3.3, page 10](https://hexagonmath.org/pdf/2612.05692v1#page=10)

When $F$ extends smoothly and flatly to zero, I obtain a local factorization with $a,b$ smooth for $x>0$. Both extend by zero as $C^1$ curves. Their values and first derivatives decay faster than every power of $x$. [Theorem 3.7, page 14](https://hexagonmath.org/pdf/2612.05692v1#page=14)

The even and odd cutoffs also let me turn a countable collection of local relations into a finite list on a whole interval. [One finite list of relations for every parameter]({% post_url 2026-12-22-interval-flatness %})

## What Lean verified

For a nonnegative smooth function of compact support on the line, Lean constructs two $C^m$ factors for each prescribed finite order $m$. For any nonnegative smooth function on an open interval it constructs a single four-tuple that works for all derivative orders at once. At every flat zero of $f$, every derivative of each of the four functions vanishes. [Finite-order pairs](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Factorization/Bony/Theorems.lean#L73) · [Four smooth squares](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Factorization/Bony/Theorems.lean#L87)

For the moving directions above, the same pair $a,b$ and the same interval work for every power in the decay estimate. Lean also checks the zero extensions and their first derivatives at zero. [First-order factors](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Factorization/Lift/Euclidean.lean#L81)

Positivity gives a second-order result, even in a real Hilbert space. Suppose $G$ is a positive semidefinite Hilbert–Schmidt curve on an open interval containing zero. Assume $G$ is $C^6$ on the interval, smooth and of rank one away from zero, and that its norm decays faster than every power at zero. Lean constructs a two-column factor $C$ on the original interval with $G=CC^*$. The columns are $C^2$, and their values and first two derivatives all have rapid decay. [Hilbert–Schmidt factors](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Factorization/Positive/Hilbert.lean#L32) · [Lean sources and verification details](https://github.com/andyzengmath/math-research-lean-formalization/tree/main/submersion)

AI tools helped me develop the arguments, draft the paper and revise it. OpenAI Codex checked references and exposition and wrote the Lean formalization. Xean coordinated checks through Microsoft 365 Copilot, including a separate reconstruction of the proofs. Human review covers part of the argument. [Provenance for hexagon:2612.05692v1](https://hexagonmath.org/2612.05692v1#files)
