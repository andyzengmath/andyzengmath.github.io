---
layout: post
title: How Deep Think audits a proof that almost works
date: 2026-12-17 10:00:00-0500
description: A moving peak exposes a gap in a compactness argument. Deep Think keeps the original proof, the counterexample, and the next question together.
tags: mathematics analysis ai-agents
categories: software
---

“By compactness, we can choose a single $N$ that works for every $x$.”

When I see that sentence in a long proof, I want to know what open cover the author used. Sometimes the answer is on the previous page. Sometimes finding it would require a new lemma.

I launched **Deep Think** on August 18, 2026, to give a coding agent a way to work on one such question and leave behind an argument I can check. The skill keeps the exact version of the proof, the sources the agent saw, and the result of each attempt. [Deep Think on GitHub](https://github.com/andyzengmath/deep-think)

{% include figure.liquid path="assets/img/deep-think/ledger.svg" class="img-fluid" loading="eager" zoomable=true alt="The record for candidate R12 links the original premises to a fresh audit of the compactness step and an unresolved uniformity gap." %}

## A proof worth challenging

Suppose $f_n$ is continuous on $[0,1]$ and $f_n(x)$ tends to zero at each point. Here is a tempting argument for uniform convergence.

> Fix a tolerance. At each point, all sufficiently late terms lie within that tolerance. By continuity, the same holds in a neighborhood of the point. Take a finite subcover and use the largest of the finitely many starting indices.

The last sentence works if the neighborhoods exist. For a fixed $x$, continuity gives a neighborhood for each sufficiently large $n$. The proof needs **one neighborhood that works for the entire tail**. The intersection of infinitely many open neighborhoods can be a single point.

A family of triangular peaks makes the gap visible. For $n\geq 2$, set

$$
f_n(x) = \max\{0, 1 - |nx - 1|\}.
$$

At $x=0$ every term vanishes. At any fixed $x>0$, the peak eventually moves entirely to the left of $x$, since its base ends at $2/n$. Yet $f_n(1/n)=1$ for every $n$. Every neighborhood of zero contains the top of every sufficiently late peak.

## What I would give the auditor

I would save the proposed argument in `proof.md` and the hypotheses in `lemmas.md`. The audit request can stay short.

> Use deep-think to check the neighborhood step in `proof.md` against the assumptions in `lemmas.md`. Write down which choices depend on $n$. If the step fails, give an explicit sequence satisfying all the hypotheses. Keep the original claim and any proposed repair separate.

In the native workflow, Deep Think first saves a fixed copy of the inputs and their hashes. The coding host runs a worker, and Deep Think associates the returned argument with that worker’s ID. For a fresh audit, the reviewer sees the candidate and its premises without the original worker’s verdict. [Native workflow](https://github.com/andyzengmath/deep-think/blob/main/references/native-hosts.md)

{% include figure.liquid path="assets/img/deep-think/native-architecture.svg" class="img-fluid" zoomable=true alt="Deep Think saves the inputs, delegates one task to a worker, and records the result under the worker ID. An interrupted run is reconciled before another attempt." %}

If a session ends just after the worker finishes, the ID gives the next session a specific result to look for. If that ID is missing, the first task is to find out what happened to the original run. Repeating the prompt might produce a different proof, leaving the first one unaudited.

## Where the next session begins

The triangular peaks settle the proposed claim. A useful next question is whether the functions in the actual problem share a Lipschitz constant. A common constant would give a radius that works for every $n$. The slopes of the triangular peaks grow like $n$, so they fail exactly that additional condition.

I would keep the counterexample with the original claim and open a separate question about the common bound. That leaves a precise place to resume, even if the next session starts weeks later.

{% include figure.liquid path="assets/img/deep-think/explorer-preview.gif" class="img-fluid d-block mx-auto" width="877" zoomable=true alt="Animated replay of a Deep Think run showing how the input, worker ID, answer, and completion record accumulate." caption="The explorer follows one run from choosing a worker to checking its answer. The record of delivery appears before mathematical acceptance." %}

The interactive explorer lets you replay a complete run, a lost receipt, or an audit that finds a gap. The companion post follows the missing bound into a larger proof. [Open the explorer](https://andyzengmath.github.io/deep-think/) · [Read about Proof Search]({% post_url 2026-12-17-proof-search %})
