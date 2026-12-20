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

**Provisional, 20 Dec 2026: the open stack (Pi Durable, Workflows, Neon).** It is my call, not final, and
it does not claim production durability.

What is tested: the core's replay safety in code (a crash right after posting posts nothing twice:
`worker.test.ts`, `dsor.test.ts`), the tenant wall, and 80 tests passing (8 skipped) in `venture/product`.
Parts of the stack are deployed on staging (step 5), and the tiny worker has run on three model
providers (step 6). The cost figure is **estimated**: the model prices are quoted, the tokens and
minutes are guessed.

What is assumed, not tested:
- that Pi Durable recovers a real crashed run without losing work (the kill test has not run),
- that the economy model scores well enough on the five golden questions (not run),
- that Pi Durable's experimental API stays usable across its minor releases.

Open blockers before this is final:

- Run the real kill test on Pi Durable.
- Run the economy-model score on the five golden questions.
- OpenAI Agents SDK and Claude Managed Agents remain untested alternatives; their durability and actual behaviour on our workload have not been measured.

Until the required measurements are complete, this remains a provisional choice, not a production-readiness claim.

**What would change it:** a measured crash on Pi Durable that loses work; a much lower price on a
managed service at our volume; or a model that only one hosted service offers and that my golden set
shows is far better.
