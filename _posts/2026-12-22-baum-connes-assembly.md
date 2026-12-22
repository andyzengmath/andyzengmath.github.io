---
layout: post
title: What can the Baum–Connes map miss?
date: 2026-12-22 11:26:00-0500
description: Every entry of an averaging matrix tends to zero as the matrix grows. Its rank stays one. Three preprints explore what this distinction means for index theory.
tags: math baum-connes operator-algebras k-theory
categories: math
---

Take a million numbers and replace each one by the average of all of them. Every entry of the matrix that does this is one millionth. How large is the operator?

Try it on a constant vector. The vector comes back unchanged. On the orthogonal complement of the constants the operator is zero. So for any number $n$ of inputs, the averaging matrix $P_n$ is an orthogonal projection of norm one.

There are two ways to read its diagonal. I can look at a single entry, or I can add them up.

$$
(P_n)_{11}=\frac{1}{n},\qquad
\operatorname{Tr}(P_n)=1.
$$

In the first of three preprints on the Baum–Connes map, I use a single diagonal entry to detect classes that the map misses. In the second, I need the ranks of a whole sequence of projections. The third asks how much we can learn by restricting the group action to compact subgroups.

## Which classes come from geometry?

For a group $G$ acting on a $C^\ast$-algebra $A$, the reduced Baum–Connes assembly map is an index map in degrees $i=0,1$,

$$
\mu_i^G(A)\colon K_i^{\mathrm{top}}(G;A)
\longrightarrow K_i(A\rtimes_r G).
$$

On the left we use spaces on which $G$ acts properly. On the right, the reduced crossed product combines the algebra $A$ and the action of $G$. A projection in this algebra gives a class in degree zero. Can we realize that class as the index of a geometric cycle on the left?

The **cokernel** measures what the map misses. Two classes give the same element of the cokernel exactly when their difference is an index. To find many independent elements, I have to rule out a whole family of linear combinations.

## One diagonal entry

Take $G$ discrete and $A=\mathbb C$. The crossed product is the reduced group algebra $C_r^\ast(G)$. Its canonical trace reads the diagonal entry at the identity element $e$ of the group,

$$
\tau_G(T)=\langle T\delta_e,\delta_e\rangle.
$$

For a finite group of order $n$, averaging its left translations gives exactly $P_n$. Its canonical trace is $1/n$. What other values can occur for projections if I am allowed to choose the group?

Guoliang Yu constructed a projection for any prescribed value between zero and one. Taking copies in different factors of a direct sum of groups lets us realize a whole sequence. I wanted to control the operators producing all these projections at once. [Yu's preprint](https://arxiv.org/abs/2610.35674v1) · [Simultaneous traces in reduced group algebras and the Baum–Connes map](https://hexagonmath.org/2612.05917v1)

Given the sequence, Theorem I constructs one two-generated group and commuting positive operators $T_j$ in its rational group ring. Their norms are at most $12$. A single gap above zero works for every $T_j$, so I can use the same continuous function on their spectra to project onto their kernels. The resulting projections $b_j$ have the prescribed traces and are independent for $\tau_G$. [Theorem I, page 3](https://hexagonmath.org/pdf/2612.05917v1#page=3)

The finite group average already illustrates the cost of a large kernel. Its kernel projection has trace $1-1/n$, and the average has $n$ terms. Theorem I shows that any nonzero group-ring operator with this kernel trace needs at least $n$ terms.

Now ask for the _same_ transcendental number $s$ in $(0,1)$ every time. Independence gives

$$
\tau_G(b_1 b_2\cdots b_m)=s^m.
$$

Assumption 2.1 records the consequence of Wolfgang Lück's trace theorem used in the paper. Every assembled class in degree zero has rational trace. Under this assumption, if a finite rational combination of the product classes came from assembly after tensoring with $\mathbb Q$, we would have

$$
c_1s+c_2s^2+\cdots+c_ms^m=r
$$

with all the $c_j$ and $r$ rational. Subtracting $r$ gives a polynomial relation for $s$. Transcendence forces every $c_j$ to vanish. Theorem IV uses this argument with a Liouville number to obtain a scalar assembly cokernel of countably infinite rational dimension in degree zero. [The trace hypothesis, pages 2–3](https://hexagonmath.org/pdf/2612.05917v1#page=2) · [The product argument, page 22](https://hexagonmath.org/pdf/2612.05917v1#page=22)

## Keeping the rank

Return to the averaging matrix. Put one copy on each of a sequence of finite connected graphs, with the number of vertices tending to infinity. The constants form the kernel of the graph Laplacian. Once again a common spectral gap lets me take all the kernel projections at once.

The second preprint uses the labelled graphs from the first. Each graph sits in a copy of a discrete group. To move along any edge, I multiply on the left by an element of a fixed finite set. Together with the spectral gap, this lets me put the averaging projections in a single reduced crossed product. The construction builds on the counterexamples with coefficients of Higson, Lafforgue and Skandalis. [Their original paper](https://nigel.higson.ca/uploads/1/2/1/4/121496570/higson_lafforgue_skandalis_-_2002_-_counterexamples_to_the_baum-connes_conjecture.pdf) · [The Baum–Connes map with coefficients and free actions](https://hexagonmath.org/2612.05919v1)

The coefficient algebra $B$ consists of sequences of functions on the group, one function per graph. Let $I$ be the ideal of sequences whose sup norms tend to zero. What happens if we change the order of taking the quotient and forming the crossed product?

- **Take the quotient first.** On a graph with $n$ vertices the diagonal has sup norm $1/n$. The sequence of diagonals therefore vanishes in $B/I$. The conditional expectation onto the coefficient algebra reads this diagonal and is faithful on positive elements. So the whole projection vanishes in $(B/I)\rtimes_r G$.
- **Take the crossed product first.** The ranks of the projection give the sequence $(1,1,1,\ldots)$. Classes from $K_0(I\rtimes_r G)$ have only finitely many nonzero ranks. The class therefore survives in the quotient of $B\rtimes_r G$ by $I\rtimes_r G$.

I can keep the projection on the odd-numbered graphs and put zero everywhere else. Then I can do the same on twice the odd numbers, four times the odd numbers, and so on. Each family has infinitely many ones in positions where all the other families have zeros. This gives independent classes even after we discard finitely supported sequences. [Proposition 8.2 and Remark 8.3, pages 9–10](https://hexagonmath.org/pdf/2612.05919v1#page=9)

Two mapping cones turn this discrepancy into an obstruction to assembly. The first records the projections killed by the quotient map. The second accounts for classes coming from the ideal. For this second cone the topological side vanishes, while the rank classes survive on the analytic side in degree one. Suspension gives a second family in degree zero. [The two cones, pages 8–10](https://hexagonmath.org/pdf/2612.05919v1#page=8)

Theorem II realizes these families for a free action of a torsion-free two-generated group on a compact metrizable space $X$ with an invariant probability measure. With coefficient $C(X)$ the cokernel has countably infinite rational dimension in both degrees. The same cokernel dimension persists for $C(X\times W)$ with the diagonal action, for any nonempty compact metrizable $G$-space $W$. [Theorem II, page 3](https://hexagonmath.org/pdf/2612.05919v1#page=3) · [Corollary 9.2, page 12](https://hexagonmath.org/pdf/2612.05919v1#page=12)

What would the trace calculation from the first paper tell us here? Every tracial state on $C(X)\rtimes_r G$ pairs to zero with the even classes just constructed. The ranks detect them independently of the scalar trace hypothesis. [Proposition 19.1, page 29](https://hexagonmath.org/pdf/2612.05919v1#page=29)

## How many compact subgroups do we need?

Fix a second countable locally compact group $G$. The Baum–Connes conjecture with coefficients for $G$ asks whether assembly is an isomorphism in both degrees for every separable $G$-algebra. Can we test this by looking at smaller groups?

In the third preprint I choose a countable family of compact subgroups of $G$ **before** anyone gives me a separable $G$-algebra $B$. If $K_\ast(B\rtimes H)$ vanishes for every $H$ on the list, must $K_\ast(B\rtimes_r G)$ vanish too? Theorem II says that an affirmative answer for every $B$ is equivalent to the conjecture with coefficients for this group. [Compact subgroup tests and the Baum–Connes map for locally compact groups](https://hexagonmath.org/2612.05918v1)

Why can a vanishing test detect a failure of surjectivity? Theorem I constructs a single auxiliary algebra $N_G$. Given $A$, take $B=A\otimes N_G$ with the diagonal action. This $B$ passes every compact subgroup test. Yet the cokernel of $\mu_i^G(A)$ injects into $K_i(B\rtimes_r G)$, and the quotient by its image is the kernel of $\mu_{i-1}^G(A)$. So the same test detects failures of injectivity as well. [Theorems I and II, page 3](https://hexagonmath.org/pdf/2612.05918v1#page=3)

Could a finite list always suffice? Consider the abelian group

$$
G=\mathbb R\times\bigoplus_{m\geq 1}\mathbb Z/6\mathbb Z.
$$

Every compact subgroup projects onto a finite subgroup of the discrete factor. Give me finitely many compact subgroups and I can find a coordinate they all miss. Proposition 9.2 uses an action through that one cyclic group to produce a coefficient that passes all your tests while the global crossed product has nonzero rational $K$-theory. This group satisfies Baum–Connes with coefficients, so the choice of the list matters even in a positive case. [Proposition 9.2, pages 12–13](https://hexagonmath.org/pdf/2612.05918v1#page=12)

## The graphs at height zero

Take the discrete group $\Gamma$ containing the labelled graphs in the second paper. Put the graphs in $\Gamma\times\mathbb R$ at height zero. Give each vertex mass $1/n$ on an $n$-vertex graph.

A compact set projects onto only finitely many points of $\Gamma$, say $k$. Every translate of that set catches at most $k/n$ of the mass. Meanwhile, expansion gives a uniform bound on the number of steps needed to get from any set carrying a quarter of the mass to any other such set.

Theorem III turns those two estimates into a _rank-one ghost_ for this nondiscrete group. The projection has rank one in every coordinate and vanishes after we take the quotient of the coefficients. Theorem IV then constructs a free action with missing classes in both degrees. The $1/n$ from the opening calculation now controls how much of a probability measure fits inside a translate of a compact set. [The measure condition and Theorems III–IV, pages 3–4](https://hexagonmath.org/pdf/2612.05918v1#page=3) · [The product example, page 19](https://hexagonmath.org/pdf/2612.05918v1#page=19)

All three Hexagon records describe the text as primarily AI-generated, with parts checked and understood by a human. OpenAI Codex helped develop the constructions, draft the proofs and revise the exposition. Xean tracked dependencies offline. The records also list Lean. [Traces](https://hexagonmath.org/2612.05917v1#files) · [Free actions](https://hexagonmath.org/2612.05919v1#files) · [Compact subgroups](https://hexagonmath.org/2612.05918v1#files)
