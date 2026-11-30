---
title: "From pipelines to prompts: why I'm moving into AI engineering"
description: "DevOps skills transfer to AI engineering better than you'd think. Here's why I'm making the jump and what this blog will cover."
tags: [ai, devops, career]
---

<!-- TODO: This is a starter post. Rewrite it in your own words. -->

For years my job has been making software boring: predictable builds, repeatable deploys,
dashboards that tell you something is wrong before a customer does. Now I'm pointing that
same instinct at AI systems.

## The model is the easy part

Getting a demo working with a large language model takes an afternoon. Getting it to work
*every day* — at a reasonable cost, with predictable latency, without quietly getting worse —
is an engineering problem. It looks a lot like the problems I already know:

- **Deployment** — versioning prompts, models and retrieval indexes like any other artifact.
- **Observability** — tracing a request through retrieval, tool calls and generation.
- **Testing** — evals are just tests for systems with non-deterministic output.
- **Cost & capacity** — tokens are the new compute bill.
- **Failure modes** — timeouts, rate limits, fallbacks and graceful degradation.

## What I'll write about here

- Building and running LLM applications in production
- Evals, guardrails, and observability for AI systems
- Platform and DevOps patterns that carry over (and the ones that don't)
- Occasionally: music, game jams, and whatever I'm tinkering with

If that sounds interesting, [grab the RSS feed]({{ '/feed.xml' | relative_url }}) or find me
on [GitHub](https://github.com/{{ site.social.github }}).

```bash
$ git checkout -b ai-engineering
Switched to a new branch 'ai-engineering'
```
