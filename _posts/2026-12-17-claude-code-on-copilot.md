---
layout: post
title: How Claude Code talks to GitHub Copilot
date: 2026-12-17 12:00:00-0500
description: How the local proxy streams a model reply back to Claude Code, and what November’s measurements tell us about the time a turn takes.
tags: claude-code github-copilot developer-tools
categories: software
---

If a reply takes twenty seconds to arrive, how much of that time did the local proxy add? To answer that, we can trace a single request and then look at what happened across thousands of calls.

On November 19, 2026, I launched **Claude Code on Copilot** as an independent continuation of `claude-code-copilot`. The project lets me keep the Claude Code interface and use models available through my GitHub Copilot plan. [Project repository](https://github.com/andyzengmath/claude-code-on-copilot) · [Project history](https://github.com/andyzengmath/claude-code-on-copilot/pull/1)

## A request makes a round trip

Suppose I ask Claude Code to explain why a test is failing. Claude Code puts the question, conversation history, and available tools into a request. A small Node.js process running on my machine receives it and looks up the requested model in Copilot’s catalog.

The two programs sometimes spell the same model name differently. For example, Claude Code can ask for `claude-opus-5-5` while Copilot lists `claude-opus-5.5`. The proxy resolves the name to the same model and version. If that model is unavailable, the request stops there.

{% include figure.liquid path="assets/img/claude-code-on-copilot/how-it-works.svg" class="img-fluid" loading="eager" zoomable=true alt="Animated request flow from Claude Code through a local proxy to GitHub Copilot. The return path streams the reply and usage back to the client." caption="The green arrows trace the outgoing request. The gray arrows follow the response back to Claude Code." %}

For models that support Copilot’s native Messages endpoint, the proxy keeps the conversation in Claude’s message format. It adjusts the fields Copilot requires and forwards response events as they arrive. If the model asks to read the failing test, Claude Code can run that tool locally and include the result in the next request. One question at the keyboard can therefore involve several model calls. [How the proxy works](https://github.com/andyzengmath/claude-code-on-copilot#how-it-works)

## Where the time goes

The November 26 performance report measures two different things. One experiment holds the prompt fixed. The other examines what happened in everyday coding sessions.

The fixed prompt asked for the integers from 1 to 400. The answer took 801 output tokens. Across two runs apiece, the proxy API, Claude Code through the proxy, and Copilot CLI generated **157 to 162 tokens per second**. These timings start after the clients have launched. Two runs per path give a quick comparison, with little information about occasional long waits.

{% include figure.liquid path="assets/img/claude-code-on-copilot/speed.svg" class="img-fluid" zoomable=true alt="For long replies, median output rates were 115.6 and 115.1 tokens per second. Mean proxy call times rose from 12.1 seconds at medium effort to 22.5 seconds at max." caption="The left panel compares long replies on two clients. The right panel groups Claude Code calls by effort level." %}

The session data cover **8,104 Claude Code calls through the proxy** and **37,307 Copilot CLI calls** on one Windows 365 Cloud PC. For replies of at least 2,000 tokens, the median rates were 115.6 and 115.1 tokens per second, respectively. These rates include the wait for the first token.

Yet the average call through the proxy lasted 22.6 seconds, compared with 13.2 seconds in Copilot CLI. The output lengths help explain the difference. Claude Code averaged 2,498 output tokens per call and Copilot CLI averaged 1,408. An extra 1,090 tokens at roughly 110 tokens per second takes about ten seconds. That estimate is close to the observed gap. [Measurements and methodology](https://github.com/andyzengmath/claude-code-on-copilot/blob/main/docs/speed-comparison-2026-11-26.md)

## How I would time the next slow turn

I would record the wait for the first token, the number of output tokens, and how many times Claude Code called the model. A long pause before the first word, a long answer, and a chain of file reads can all feel like the same delay at the keyboard. Each points to a different part of the workflow.

The session comparison reflects one person’s mix of tasks, context sizes, and effort settings. For a closer look at a particular delay, I would repeat the same prompt with the same model and effort, time each call, and count the tool rounds separately. [Setup and examples](https://github.com/andyzengmath/claude-code-on-copilot#quick-start)
