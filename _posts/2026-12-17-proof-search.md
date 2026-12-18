---
layout: post
title: How Proof Search chooses the next lemma
date: 2026-12-17 11:00:00-0500
description: A worked example in functional analysis shows how a proof graph keeps track of alternative routes, a missing bound, and the precise role of completeness.
tags: mathematics functional-analysis ai-agents
categories: software
---

Suppose I have a correct compactness lemma, a failed attempt using monotonicity, and an afternoon to spend on the proof. Which question should I work on next?

I launched **Proof Search** on September 7, 2026, to make that decision easier to revisit across research sessions. It stores the exact claim at each point in a proof graph, the hypotheses available there, and the ways a result could help establish the main theorem. [Proof Search on GitHub](https://github.com/andyzengmath/proof-search)

{% include figure.liquid path="assets/img/proof-search/proof-graph.svg" class="img-fluid" loading="eager" zoomable=true alt="The main theorem has two possible routes. One requires a checked compactness lemma and a missing uniform bound. The other, based on monotonicity, is parked." %}

## Two routes to uniform convergence

Here is a concrete example with the shape of the graph above. Let $X$ be a Banach space and let $T_n$ be bounded linear functionals on $X$. Suppose $T_n x \to 0$ for every $x\in X$. Can we prove that this convergence is uniform on every nonempty compact subset $K$ of $X$?

**Route B** looks at the continuous functions $x\mapsto \lvert T_n x\rvert$ on $K$. If they decreased pointwise to zero, Dini’s theorem would give uniform convergence. But our hypothesis allows the values to go up as well as down. Even on the real line, taking $T_n x=(2+(-1)^n)x/n$ gives oscillations at $x=1$. We can park this route and keep the theorem open.

**Route A** uses a finite net. Compactness lets us approximate every point of $K$ by one of finitely many centers. Pointwise convergence handles the centers. To control the distance from a center $y$ to a nearby point $x$, we have

$$
|T_n x| \leq |T_n y| + \|T_n\|\,\|x-y\|.
$$

The centers have to work for every sufficiently large $n$. Can we find one bound on the operator norms?

This is what the **AND** and **OR** labels in the graph mean. Route A needs both the finite net and a uniform bound. Either complete route would prove the theorem. The graph now gives us a reason to spend the next session on the bound.

## One question for Deep Think

Proof Search ranks possible actions by how much they could settle about the main claim, what else they would unlock, and their cost. A coordinator records the question and a budget. Deep Think can then work on the mathematics of that single step. [Search workflow](https://github.com/andyzengmath/proof-search/blob/main/skills/proof-search/references/graph-search-workflow.md)

> For this episode, establish a uniform bound on the norms of the $T_n$. Identify exactly where completeness enters. Test what happens if we drop it.

{% include figure.liquid path="assets/img/proof-search/search-loop.svg" class="img-fluid" zoomable=true alt="A coordinator selects a bounded action, delegates the investigation to Deep Think, checks the result, and updates the graph. Completed stages are validated and published." %}

For each $x$ in **all of $X$**, the sequence $T_n x$ converges and hence is bounded. Since $X$ is complete, the uniform boundedness principle gives a finite $M=\sup_n \lVert T_n\rVert$. [MIT lecture notes, Theorem 1.3](https://ocw.mit.edu/courses/18-102-introduction-to-functional-analysis-spring-2021/3d4cc88026d44a01f936cd6a0aa995cb_MIT18_102s20_lec_FA.pdf#page=28)

Now choose a finite net in $K$ of radius $\varepsilon/(2(M+1))$. Eventually $\lvert T_n y\rvert \lt \varepsilon/2$ at every center. The second term in the estimate is also below $\varepsilon/2$, which finishes the proof.

## Why the scope belongs in the graph

Replace $X$ by the finitely supported sequences with the supremum norm. Put $T_n x=nx_n$. Each $T_n$ is continuous, and for each fixed $x$ the sequence $T_n x$ is eventually zero. But the norms grow like $n$.

Let $e_n$ denote the $n$th coordinate vector. The points $e_n/n$ converge to zero, so together with zero they form a compact set. At the $n$th point, $T_n(e_n/n)=1$. Uniform convergence fails.

The same investigation has now produced a proof for Banach spaces and a counterexample for general normed spaces. Each result needs its own hypotheses. Proof Search keeps both in `research-graph.json`, with the arguments in the accompanying research files. The next session can start from the exact boundary between the two results. [How Deep Think audits a proof]({% post_url 2026-12-17-deep-think %})
