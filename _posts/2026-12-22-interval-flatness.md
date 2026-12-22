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

I used AI tools in developing the arguments and writing the manuscript. OpenAI Codex checked the exposition and references. Xean coordinated proof checks through Microsoft 365 Copilot, including a separate reconstruction from the statements and assumptions. Human review covers part of the argument. [Provenance for hexagon:2612.05748v1](https://hexagonmath.org/2612.05748v1#files)
