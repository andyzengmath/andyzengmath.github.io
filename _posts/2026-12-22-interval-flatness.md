---
layout: post
title: One finite list of relations for every parameter
date: 2026-12-22 00:40:00-0500
description: A two-term equation illustrates why the projection onto a line gives a flat extension of smooth function rings. What changes over a plane?
tags: math smooth-functions commutative-algebra differential-geometry
categories: math
---

Suppose two smooth functions on the plane satisfy

$$
x u(x,y)+x^2 v(x,y)=0.
$$

What can I say about $u(0,y)$? Substituting $x=0$ gives $0=0$. But for $x\ne 0$ I can divide by $x$ and get $u=-xv$. By continuity, $u(0,y)=0$ for every $y$. In fact I can write the entire family of solutions as

$$
\begin{pmatrix}u(x,y)\\v(x,y)\end{pmatrix}
=\begin{pmatrix}-x\\1\end{pmatrix}v(x,y).
$$

All the dependence on $y$ sits in the scalar multiplier. The column on the right is a single relation between $x$ and $x^2$ on the line.

What if I replace $x$ and $x^2$ by an arbitrary finite list of smooth functions of $x$? How many columns will I need as $y$ varies?

## What has to be finite

Let $I$ be an open real interval and let $Y$ be any open subset of $\mathbb R^k$ for finite $k$. Write the functions on the interval as a row $A(x)$ of length $q$. Suppose I have a smooth column $B(x,y)$ satisfying $A(x)B(x,y)=0$ on $I\times Y$.

For each fixed $y$, I already have a relation on the interval. I want to choose finitely many smooth columns $c_1,\ldots,c_s$ on $I$ with $A c_i=0$ so that

$$
B(x,y)=\sum_{i=1}^s c_i(x)h_i(x,y)
$$

with smooth scalar functions $h_i$ on the product. I get to see the whole family $B$ before choosing the columns. A different family may call for a different list.

This is the relation criterion for flatness of the ring map

$$
C^\infty(I)\longrightarrow C^\infty(I\times Y)
$$

given by pulling back real functions along the projection. I use the ordinary algebraic tensor product, where each tensor is a finite sum. Even a series that converges with all its derivatives would still leave me the problem of getting a finite expression.

In my new preprint I prove that such a list always exists, even for a matrix $A$ with several rows. Near any point of $I$, Theorem 2 gives a bound of $W_q=(6^{q+1}-6)/5$ columns. For two unknowns that works out to 42 columns locally and 84 on the whole interval. Where does the doubling come from? [_Ordinary flatness of smooth interval projections_](https://hexagonmath.org/2612.05748v1)

## Why start with a Fourier series?

If I expand in $y$, every Fourier coefficient is already a relation in $x$. Indeed, I can pull $A(x)$ outside the integral defining the coefficient. This gives me precisely the kind of columns I want, except that I may have infinitely many of them.

To handle a possibly unbounded or disconnected $Y$, I work in boxes and use a partition of unity. After weighting the Fourier coefficients, I take them as the columns of a single Hilbert–Schmidt operator $F(x)$ from a sequence space to $\mathbb R^q$. I put the trigonometric functions and reciprocal weights into a vector $\Gamma(y)$. The weights make both maps smooth and give

$$
\begin{aligned}
A(x)F(x)&=0,\\
B(x,y)&=F(x)\Gamma(y).
\end{aligned}
$$

Now the only variable in the operator curve is $x$. [The construction, pages 33–36](https://hexagonmath.org/pdf/2612.05748v1#page=33)

## Keeping the right image when the rank drops

At each $x$ the image of $F(x)$ has dimension at most $q$. Picking a basis separately at each point gives me little control over smoothness. Even the number of basis vectors can change.

Theorem 3 gives a local factorization $F=CL$ with both factors smooth. The matrix $C$ has a fixed number of columns, and at every point they span exactly the image of $F$. In particular, wherever $F$ vanishes, every column of $C$ vanishes too. The proof uses induction on rank and estimates near points where every derivative of $F$ vanishes. [Theorems 2 and 3, page 3](https://hexagonmath.org/pdf/2612.05748v1#page=3)

Since the image lies in the kernel of $A$, I have $AC=0$. The coefficients I wanted are the entries of $L(x)\Gamma(y)$. The same interval works for every $y$.

## Where the factor of two comes from

I cover $I$ by a chain of intervals and choose smooth cutoffs $\rho_i$ with $\sum_i \rho_i^2=1$. Only neighbors can have overlapping supports. On the $i$th interval I multiply both local factors by $\rho_i$, so their product becomes $\rho_i^2 F$.

All the even cutoffs have disjoint supports. I can add the even left factors together and the even right factors together. When I multiply the two sums, every cross term vanishes. The same works for the odd intervals. Two sets of columns therefore suffice for the entire chain. [The gluing argument, pages 36–38](https://hexagonmath.org/pdf/2612.05748v1#page=36) · [How the same idea gives four smooth squares]({% post_url 2026-12-22-smooth-sums-of-squares %})

## From a line to a plane

The result on germs follows by choosing representatives of a finite relation on one common product neighborhood. This gives flatness of $\mathcal E_1\to\mathcal E_{1+k}$, where $\mathcal E_d$ is the ring of smooth germs at the origin in $\mathbb R^d$.

For the projection $\mathbb R^3\to\mathbb R^2$, a two-generated ideal already detects failure of flatness. Together with the higher-dimensional result, this gives the exact answer for Euclidean coordinate projections with positive-dimensional fibers. The pullback is flat precisely in base dimensions zero and one, both globally and on germs. [The planar example](https://arxiv.org/abs/2612.35466) · [Two functions on the plane and a hundred relations]({% post_url 2026-12-22-planar-projection %}) · [Base dimension at least three](https://arxiv.org/abs/2612.02522v1) · [Theorem 4, page 41](https://hexagonmath.org/pdf/2612.05748v1#page=41)

## What Lean verified

For two unknowns, can I use the same 42 columns on the whole interval? Lean verifies that I can. It fits $I$ inside $(-1,1)$ by sending $x$ to $t=x/(1+\sqrt{1+x^2})$. A smooth weight $w$ stays positive on $I$ and makes the curve $w(x)F(x)$ extend smoothly by zero in the new coordinate. I can now apply the image factorization once, pull the factors back to $I$ and divide the right factor by $w$. This gives $W_q$ columns globally for the original parameter set $Y$. [Change of variable](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Interval/Lifting.lean#L25) · [Global bound](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Interval/Theorems.lean#L33)

Lean also proves the real rational factorization theorem in §2, including equality of images at points where the rank drops. The formal proof uses estimates on the real interval. The paper’s intermediate valuation-ring lemmas, valued factorization theorem and ultraproduct argument remain outside the formalization. [Rational factors](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Interval/Fractions/FieldRank.lean#L87)

### From projections to submersions

Lean proves flatness on interval products and checks the dimension threshold for both global functions and germs. For a smooth submersion with nonempty source, base dimension at least two and positive-dimensional fibers, it proves nonflatness at every source point. To obtain a global obstruction, the proof multiplies a local relation by a smooth cutoff equal to one near the chosen point. [Dimension threshold](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Interval/Theorems.lean#L54) · [Cutoff argument](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Manifold.lean#L75) · [Submersion theorem](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Nonflatness.lean#L62)

For a coordinate projection with base dimension at least three and positive fiber dimension, write $A$ for the smooth functions on the base and $B$ for those on the product. The companion paper constructs an ideal $J$ with four generators in $A$. Lean verifies $\operatorname{Tor}_1^A(A/J,B)\ne 0$ for this ideal. [Four-generator proof](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/PowerIdeal/Graded/Higher.lean#L83)

The same paper proves a division result with parameters. Suppose $F(x,y)$ is smooth and flat along $E\times\mathbb R^r$ for a closed set $E$ on the line. Lean constructs $F(x,y)=\rho(x)G(x,y)$ with one smooth divisor $\rho$ for every $y$. It vanishes exactly on $E$ and is flat there. The smooth quotient $G$ is flat along $E\times\mathbb R^r$ too. [Parameterized division](https://github.com/andyzengmath/math-research-lean-formalization/blob/908426c454776a84e739c406147c2bc1ac84a5e4/submersion/Submersion/Division/Parameterized.lean#L57) · [Lean sources and verification details](https://github.com/andyzengmath/math-research-lean-formalization/tree/main/submersion)

I used AI tools in developing the arguments and writing the manuscript. OpenAI Codex checked the exposition and references and wrote the Lean formalization. Xean coordinated proof checks through Microsoft 365 Copilot, including a separate reconstruction from the statements and assumptions. Human review covers part of the argument. [Provenance for hexagon:2612.05748v1](https://hexagonmath.org/2612.05748v1#files)
