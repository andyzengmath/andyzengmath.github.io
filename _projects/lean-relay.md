---
layout: page
title: Lean Relay
permalink: /projects/lean-relay/
description: A command-line tool and agent skill for sending a Lean 4 goal to a specialist and checking the proof locally.
img: assets/img/lean-relay/card.png
importance: 1
category: AI and Machine Learning
---

<a href="https://andyzengmath.github.io/lean-relay/">
  <img class="img-fluid rounded" src="https://andyzengmath.github.io/lean-relay/media/banner.png" width="1296" height="432" alt="Open the interactive Lean Relay walkthrough" />
</a>

<div class="text-center my-4">
  <a href="https://github.com/andyzengmath/lean-relay" class="btn btn-primary">View on GitHub</a>
  <a href="https://andyzengmath.github.io/lean-relay/" class="btn btn-outline-primary">Try the demo</a>
</div>

## One proof obligation at a time

Lean Relay connects a coding agent to 14 specialist skills. Pick the task at hand, such as finding a lemma, checking the hypotheses against a paper, or repairing a tactic. Relay packages the selected instructions with your question and the source files you choose. [Explore the skills](https://andyzengmath.github.io/lean-relay/#skills)

With M365 enabled, Relay checks which models are available before sending the task. If M365 is unavailable at that point, your coding agent can use its own worker. You can also choose the native route directly. [Connect a specialist](https://github.com/andyzengmath/lean-relay#connect-a-specialist)

When the answer arrives, Relay checks which files the specialist saw and flags any that have changed. You can then inspect the proposed proof, build the affected module, and ask Lean to replay it. [Why moving a zero matters]({% post_url 2026-12-22-lean-relay %})

## Run the example locally

With Python 3.10 or later and [elan](https://github.com/leanprover/elan) installed, you can run the example without a model account.

```sh
git clone https://github.com/andyzengmath/lean-relay.git
cd lean-relay
python scripts/relay.py check RelayDemo --package example --audit --replay
```

Look for `"build":"passed"`, `"axioms":[]`, and `"replay":"passed"`. The audit asks Lean which axioms the theorem uses. The replay checks the compiled proof in the kernel. [Example source](https://github.com/andyzengmath/lean-relay/blob/main/example/RelayDemo.lean) · [Axiom check](https://github.com/andyzengmath/lean-relay/blob/main/example/Audit.lean)
