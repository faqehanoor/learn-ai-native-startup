# Foundation memo

Draft, 19 Dec 2026. Every number is marked **measured** or **estimated**. The choice is the founder's.

## Cost per job with our own job mix (from `venture/toolkit/cost-model/`)

| Foundation | Model + runtime | Review | Total per job | Label |
| --- | ---: | ---: | ---: | --- |
| Pi Durable (open stack) | $0.2075 | $5.00 | $5.2075 | **estimated** (the model prices are quoted; tokens and minutes are guessed) |
| OpenAI Agents SDK | $0.2075 + what we run ourselves | $5.00 | at least $5.2075 | **estimated** |
| Claude Managed Agents | tokens (same job estimate as Pi: $0.2075) + session runtime (10 minutes assumed x $0.08/hour = $0.0133) | $5.00 | $5.2208 | **estimated**: the token cost reuses the Pi estimate; the runtime is a guessed 10 minutes |

The review is 96% of the cost on every foundation: the foundation choice barely moves the bill at our scale. That is the step 13 finding, applied here.

Published rates for Claude Managed Agents (opened 20 Dec 2026, https://platform.claude.com/docs/en/about-claude/pricing): **$0.08 per session-hour**, metered only while the session is `running`, plus tokens at the model's token prices. The runtime of our job is not measured.

## What each crash did

**Not measured yet.** The kill tests on real Pi Durable and on the SDK need a Cloudflare account and a deploy (NEEDS HUMAN). The core's crash behaviour is tested in code: a crash right after posting posts nothing twice (`worker.test.ts`, `dsor.test.ts`).

## The economy model's score

**Not run yet.** It needs a key and spend approval (NEEDS HUMAN). The five golden questions come from step 6's method; the eval is ready in `venture/toolkit/tiny-worker/`.

## My choice

**Draft: the open stack (Pi Durable, Workflows, Neon).** Reasons: it is durable by design (the crash tests can be real), it lets us change models (a cost lever, since review dominates but models change), and our numbers put it among the cheapest. The academy's reference stack is also the one its prompts and graders know.

**What would change it:** a measured crash on Pi Durable that loses work; a much lower price on a managed service at our volume; or a model that only one hosted service offers and that our golden set shows is far better.
