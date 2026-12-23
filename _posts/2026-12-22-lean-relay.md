---
layout: post
title: Lean Relay and the proof that went stale
date: 2026-12-22 18:20:00-0500
description: Moving a zero from one side of a sum to the other changes which proof Lean accepts. A one-line example shows why I keep the source with an agent’s answer.
tags: lean4 mathematics ai-agents
categories: software
---

Suppose I send a coding agent this goal.

```text
n : Nat
⊢ 0 + n = n
```

While the agent is working, I move the zero to the other side of the addition sign. The answer comes back.

```lean
exact Nat.zero_add n
```

Should I paste it in?

I tried both versions in Lean 4.37.1. Pasting that line into the edited proof gave me this error.

```text
Type mismatch
  Nat.zero_add n
has type
  0 + n = n
but is expected to have type
  n + 0 = n
```

The agent had answered exactly the question I sent.

## Which argument does Lean compute on?

Addition on natural numbers in Lean computes by recursion on the second argument. When that argument is zero, `n + 0` reduces to `n`. Lean can close the goal by reflexivity. In `0 + n` the second argument is a variable, so the computation has to wait. The library theorem `Nat.zero_add` supplies the equality for every `n`.

These are the two proofs that worked.

```lean
example (n : Nat) : 0 + n = n := by
  exact Nat.zero_add n

example (n : Nat) : n + 0 = n := by
  rfl
```

## Keeping the answer with the question

I built **Lean Relay** while working on a partial Lean formalization of three papers on Lie algebroids. In a one-line theorem the edit is easy to spot. In a longer development, the change might be a hypothesis in a definition several files away. I wanted to be able to ask which version the specialist had actually read. [The three-paper library](https://github.com/andyzengmath/math-research-lean-formalization/tree/main/lie-algebroids) · [Lean Relay on GitHub](https://github.com/andyzengmath/lean-relay)

<a href="https://andyzengmath.github.io/lean-relay/?scenario=changed">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://andyzengmath.github.io/lean-relay/media/workflow.png" />
    <img class="img-fluid rounded" src="https://andyzengmath.github.io/lean-relay/media/workflow.gif" width="1200" height="452" loading="lazy" alt="A Lean goal goes to M365 Copilot or a native agent. Relay checks the reply against the sources before Lean replays the proof." />
  </picture>
</a>

For the example in the repository, I asked the proof specialist to check the tactic in `RelayDemo.zero_left`. Relay sent the skill instructions and the Lean file to M365 Copilot. The reply identified the lemma and explained how its type matched the goal.

Relay saves a fingerprint of each file it sends. When the reply arrives, Relay compares those fingerprints with the files on disk. Even editing a comment makes `status` report `"stale_sources":true`. I can read the diff to decide whether the argument still applies.

When the files match, I still compare the Lean statement with the paper. An extra hypothesis can make a proof much easier and leave the original problem open.

For `zero_left`, I built the module, ran `#print axioms RelayDemo.zero_left`, and replayed the compiled proof in the Lean kernel. The replay passed, and Lean reported that the theorem depends on no axioms. [Read the proof](https://github.com/andyzengmath/lean-relay/blob/main/example/RelayDemo.lean)

## Try changing the file

Select **File changed** in the walkthrough. The trace stops at **Stale source**. Then select **Native** and advance two steps to see the proof that reaches Lean. The walkthrough runs in your browser. You can also run the kernel check locally without an AI account. [Interactive walkthrough](https://andyzengmath.github.io/lean-relay/) · [Project and setup instructions]({% link _projects/lean-relay.md %})
