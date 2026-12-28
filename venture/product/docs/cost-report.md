# Cost report: fifty jobs, priced

Updated 28 Dec 2026. **A real 50-job run was executed** against the deployed staging worker (not the dev branch) by the agent with founder permission. The numbers below are from the worker's own `/usage` totals (Pi usage), not guesses. They measure model usage as reported by the worker; they do **not** include human review time, and they do **not** include Cloudflare/Neon/R2 platform bills.

## Run (measured)

- Date: 2026-12-28T16:48:30.053Z
- Environment: `https://ledger-desk-pi-staging.learn-mcp-step-14.workers.dev` (deployed `ledger-desk-pi-staging`)
- Company/conversation: `company-a` / `cost-run-2026-12-28` (made-up demo company)
- Jobs: 50 made-up shop-month messages (4 kinds, rotated)
- Source: `scripts/price-jobs.ts` (usage before/after each job, waited until usage settled)

| Kind of work | Jobs | Total tokens | Total model cost | Cost per job | Label |
| --- | ---: | ---: | ---: | ---: | --- |
| Categorize | 13 | 220,887 | $0.024723 | $0.001902 | measured (worker usage) |
| Match bank lines | 13 | 190,622 | $0.018116 | $0.001394 | measured (worker usage) |
| Answer owner questions | 12 | 331,647 | $0.031106 | $0.002592 | measured (worker usage) |
| Prepare the close | 12 | 488,895 | $0.039608 | $0.003301 | measured (worker usage) |
| **Total** | **50** | **1,246,820** | **$0.114580** | **$0.002292 avg** | |

## Comparison with step 13 (estimated model)

Step 13 model (`venture/toolkit/cost-model/src/run.ts`) estimated per shop-month:

| Line | Step 13 estimate (per job) | Step 13 estimate (50 jobs) | This run (measured model usage) | Label |
| --- | ---: | ---: | ---: | --- |
| Model calls | $0.2070 | $10.35 | $0.114580 total ($0.002292/job avg) | measured model usage is far lower than the guessed token model |
| Runtime | $0.0005 | $0.025 | not measured separately | still estimated/unknown |
| Review (30 min at $10/h) | $5.0000 | $250.00 | not measured | still estimated |
| **Total incl. review** | **$5.2075** | **$260.375** | **$0.114580 + runtime + review (unknown)** | incomplete without review/runtime |

## What this means (honest)

- The worker's model-call cost in this run was about **$0.00229 per job** on average (Gemini 3.1 Flash Lite, per worker-reported usage), much lower than the Step 13 token guess.
- This does **not** prove full job cost. Step 13's point still stands: **review time dominates** if it is real (30 min at $10/h = $5.00/job). Review time was not measured.
- This run was on the deployed staging worker with demo/made-up inputs, not on the Neon dev branch with real shop-month data and not with R2 receipts attached (R2 is blocked).

## What still must be measured

- Real review time on a real close (minutes per job).
- Runtime/platform cost (Cloudflare/Neon/R2) from actual bills/usage.
- A run with real receipt/R2 flow once R2 is enabled (card/dashboard blocker).
- Re-run `venture/toolkit/cost-model/` with measured numbers after review time is known.
