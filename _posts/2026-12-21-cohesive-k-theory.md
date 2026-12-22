---
layout: post
title: Two flat connections on the same line
date: 2026-12-21 03:00:00-0500
last_updated: 2026-12-22
description: A three-dimensional algebra has the cohomology of a point. Why do its cohesive modules give two independent K-classes?
tags: math k-theory dg-categories differential-geometry
categories: math
---

I started with a comparison that I thought might be an isomorphism, at least in degree zero. Take a differential graded algebra $A$ and form Jonathan Block's dg category $\mathcal P_A$ of cohesive modules. Can we recover the topological $K$-theory of $\mathcal P_A$ just from the topological $K$-theory of $A$?

In my new preprint I give an example where $K^{\mathrm{top}}_0(A)\cong\mathbb Z$ and $K^{\mathrm{top}}_0(\mathcal P_A)\cong\mathbb Z^2$. What I like about this example is that I can write down both generators of the second group on the same one-dimensional vector space. [_Topological K-theory of cohesive modules_](https://hexagonmath.org/2612.05325v1)

## Three basis elements

Let $x$ have degree one and consider the associative differential graded algebra

$$
A=\mathbb C[x]/(x^3),\qquad dx=-x^2.
$$

Its basis is $1,x,x^2$. The differential carries the line spanned by $x$ isomorphically onto the line spanned by $x^2$. Only the constants survive in cohomology. The projection $A\to\mathbb C$ is therefore a quasi-isomorphism.

I use Blanc's topological $K$-theory of dg categories. For $A$ itself this means applying the theory to perfect $A$-modules. The projection identifies their $K$-theory with periodic complex $K$-theory $KU$. This accounts for the first copy of $\mathbb Z$.

## Two ways to make a line flat

For this algebra, a cohesive module starts with a bounded graded vector space $E$ of finite total dimension. On $E\otimes_{\mathbb C} A$ we choose a degree-one operator $D$ satisfying the graded Leibniz rule and $D^2=0$.

Take $E$ to be a line in degree zero with basis vector $e$. The only choice is a scalar $\lambda$ giving $D(e)=\lambda e x$. The Leibniz rule determines what happens next.

$$
\begin{aligned}
D^2(e)&=\lambda D(e)x+\lambda e\,dx\\
      &=(\lambda^2-\lambda)e x^2.
\end{aligned}
$$

The very pair $x,x^2$ that disappeared in cohomology gives the equation for flatness. There are two solutions, $\lambda=0$ and $\lambda=1$. Call the resulting lines $L_0$ and $L_1$.

On a larger vector space in degree zero, the same calculation gives a matrix $X$ satisfying $X^2=X$. Writing $v=(v-Xv)+Xv$ splits the space into the kernel and image of $X$. The kernel contributes copies of $L_0$ and the image contributes copies of $L_1$.

## Why both classes survive

A cohesive module can occupy several degrees. Its differential can even have a term involving $x^2$ that lowers the coefficient degree by one. What relations can these larger objects impose on our two classes?

Set $x=0$ in $D$. The differential that remains on $E$ gives what I call the coefficient complex. In the proof of Theorem II, I filter the cohesive module so that, up to homotopy, each successive quotient is one cohomology space of this complex, placed in its original degree and equipped with its induced flat connection. Taking the alternating sum of these pieces explains why $[L_0]$ and $[L_1]$ generate. [The filtration, pages 10–12](https://hexagonmath.org/pdf/2612.05325v1#page=10)

To see why the classes are independent, look at the maps between the two lines. The complex of maps from $L_0$ to $L_1$ in degrees zero, one and two is

$$
\mathbb C \xrightarrow{1} \mathbb C \xrightarrow{0} \mathbb C.
$$

The last copy of $\mathbb C$ survives in cohomology. In particular, there is a nonzero map from $L_0$ to $L_1[2]$ in the homotopy category.

Proposition 3.2 allows these higher morphisms. It uses two facts about our generators. Their morphism complexes start in degree zero, and in degree-zero cohomology only the scalar endomorphisms of each line survive. We get a separate copy of $KU$ for each line. More generally, when $A^0$ is finite dimensional and semisimple, Theorem II gives one copy for each isomorphism class of simple flat connections. [Proposition 3.2, page 9](https://hexagonmath.org/pdf/2612.05325v1#page=9)

## What the two maps do

From left to right, the three degree-zero $K$-groups below come from perfect $A$-modules, cohesive modules and complexes of vector spaces. In the middle I use the ordered basis $[L_0],[L_1]$.

$$
\mathbb Z \xrightarrow{n\mapsto(n,0)}
\mathbb Z^2 \xrightarrow{(a,b)\mapsto a+b}
\mathbb Z.
$$

The first map takes the class of the free module of rank one with its usual differential to $[L_0]$. The second keeps the coefficient complex. Both lines have dimension one, so the second map sends both generators to $1$. The composite is the identity. Yet $[L_1]$ lies outside the image of the first map, and $[L_1]-[L_0]$ generates the kernel of the second. [Example 5.3, page 14](https://hexagonmath.org/pdf/2612.05325v1#page=14)

There is a way to recover the answer from $A$. Theorem I uses the compact objects in the derived category of the second kind. Here we invert a map of dg modules if it induces a quasi-isomorphism on mapping complexes out of every finite graded-free module with a compatible differential. Both $L_0$ and $L_1$ occur among those tests. [Section 2.4, page 6](https://hexagonmath.org/pdf/2612.05325v1#page=6)

## A line on the two-sphere

There is a geometric way to see what a choice of connection can change. Take the holomorphic line bundle $\mathcal O(1)$ on the Riemann sphere. Its holomorphic structure gives a flat $(0,1)$-connection. Could I also equip the underlying smooth line bundle with an ordinary flat connection?

Since $S^2$ is simply connected, parallel transport would give a global trivialization. But the first Chern number of $\mathcal O(1)$ is one.

The de Rham and Dolbeault algebras on this sphere have exactly the same smooth functions in degree zero. For the de Rham algebra, the degree-zero group of cohesive modules is $\mathbb Z$, generated by the trivial flat line. For the Dolbeault algebra, it is $KU^0(S^2)\cong\mathbb Z^2$. Here the coordinates are rank and first Chern number. Subtract the trivial line from $\mathcal O(1)$ and we get a class with coordinates $(0,1)$. [Section 6.3, page 18](https://hexagonmath.org/pdf/2612.05325v1#page=18)

## What Lean verified

The difference $[L_1]-[L_0]$ already survives in the ordinary Grothendieck group $K_0(\mathsf{Ho}\,\mathcal P_A)$. Here we impose the relation $[F]=[E]+[\operatorname{Cone}(f)]$ for every morphism $f\colon E\to F$ in the homotopy category. Lean verifies that $[L_0]$ and $[L_1]$ form a basis. Extending scalars from $\mathbb C$ sends $n$ to $(n,0)$, and taking the Euler characteristic of the coefficient complex sends $(a,b)$ to $a+b$. [The cubic calculation](https://github.com/andyzengmath/math-research-lean-formalization/blob/4979ba44bf202311ab94421aa4bc8bad7679c3c5/dgc-ktheory/CohesiveK.lean#L41)

More generally, suppose $A^0=\mathbb C$ and $A^1$ is finite dimensional. Write $D_0$ for the differential of the coefficient complex of $E$. The truncation argument gives

$$
[E]=\sum_i(-1)^i[H^i(E,D_0)].
$$

On the right, each cohomology space carries its induced flat connection and sits in degree zero. Lean checks that the alternating sum inverts the map from the Grothendieck group of flat connections to the Grothendieck group of the homotopy category. [Euler formula](https://github.com/andyzengmath/math-research-lean-formalization/blob/4979ba44bf202311ab94421aa4bc8bad7679c3c5/dgc-ktheory/CohesiveK/HoKZero.lean#L127)

There is one basis element for each isomorphism class of simple flat connections. The unit and augmentation on ordinary $K_0$ are isomorphisms precisely when every finite-dimensional flat connection has a filtration with trivial one-dimensional quotients. In our example, $L_1$ itself fails this test. [Comparison and filtration criterion](https://github.com/andyzengmath/math-research-lean-formalization/blob/4979ba44bf202311ab94421aa4bc8bad7679c3c5/dgc-ktheory/CohesiveK/Ordinary.lean#L68)

Lean also verifies the Morita equivalence in Proposition 2.3 and the equivalence of ordinary localizations in §2.4. Here $A^0$ can be noncommutative. The proof tracks the rank-one representable through both equivalences and identifies its image with the regular right module $(A,d)$. [Morita equivalence](https://github.com/andyzengmath/math-research-lean-formalization/blob/4979ba44bf202311ab94421aa4bc8bad7679c3c5/dgc-ktheory/CohesiveK/Morita.lean#L54) · [Localization and the regular module](https://github.com/andyzengmath/math-research-lean-formalization/blob/4979ba44bf202311ab94421aa4bc8bad7679c3c5/dgc-ktheory/CohesiveK/SecondKind.lean#L65)

The formalization uses Lean 4.37.1. Kernel replay checked 3,229 constants across 108 modules, and the axiom audit covered 1,193 theorems. The enhanced comparison on compact objects, the passage to Blanc's topological $K$-theory, the general semisimple case and the geometric applications rely on the arguments in the paper. [Lean sources, verification results and build instructions](https://github.com/andyzengmath/math-research-lean-formalization/tree/main/dgc-ktheory)

I posed the comparison question and directed the project. OpenAI Codex developed the arguments and examples, drafted the manuscript and wrote the Lean formalization. Xean coordinated independent AI checks. [Provenance for hexagon:2612.05325v1](https://hexagonmath.org/2612.05325v1#files)
