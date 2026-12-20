# Step 31: Keep Personal Data in Its Place

**Done when (drafted with my AI; confirm it is yours):** every flow that carries customer text has an action I chose (pass, mask, mask and restore, route or refuse); the filter is measured on our field's text before I trust it; planted personal values never reach a destination the table forbids; every flow fails closed when the filter is down; the placeholder mapping is tenant-walled, retention-limited and deleted with the company.

## What was done (with my AI, 20 Dec 2026)

- `src/privacy/` - the one module the rest of the code calls:
  - `types.ts`: the eight Privacy Filter labels, a validated span, a flow policy (action, labels, operating point, route target).
  - `rules.ts`: fixed-format rules (email, phone, CNIC, IBAN, card-like, key-shaped secrets) as the second detector.
  - `spans.ts`: overlapping spans merged into their union (a placeholder never cuts a value in half).
  - `mask.ts`: `mask` (irreversible labels) and `maskAndRestore` (numbered placeholders with a nonce, mapping saved in the company's store; `restore` only from the database).
  - `store.ts`: the placeholder mapping store (memory + Neon), per company, with a per-company retention purge and company deletion.
  - `flows.ts`: applies a flow's action; a filter failure refuses for mask, mask-and-restore and refuse, and never sends the text unfiltered.
  - `adapters/container.ts`: the HTTP adapter to the filter service, re-validating the answer against our text.
- `migrations/0006_privacy_placeholders.sql`: the mapping table, forced row-level security, company policy, least grants. Applied on the Neon dev branch (owner) on 20 Dec.
- `privacy-filter/`: the Node 24 service (Zod request/answer, `POST /detect`, `GET /health`, startup refusal on an unknown label, Dockerfile with the weights baked in).
- `docs/personal-data-flows.md`: every flow (20 rows), destination, personal data it can carry, whether the destination needs it - with the **action column left empty for me**.
- `src/privacy/eval.ts` + `test/privacy/eval.test.ts`: the 100-case labelled corpus and the scorer; `docs/privacy-filter-eval.md` records the rules-only baseline.
- `venture/toolkit/privacy-check/privacy-check.mjs`: the pre-commit scan (file:line and kind only, never the value), with a self-test.

## Test results (20 Dec 2026)

- Product privacy tests, cross-tenant and deletion suites: **40 passed** (6 files). Includes canaries, fail-closed, mapping tenant wall, retention and deletion.
- `test/privacy/placeholders.integration.test.ts` on the real Neon dev branch, assertions as `ledger_worker`: **1 passed** - B cannot read or delete A's mapping, A's retention purge deletes only A's expired rows, company erasure takes A's and leaves B's.
- Privacy filter service shape tests: **3 passed**.
- `tsc --noEmit` clean in both `venture/product` and `privacy-filter`.
- `privacy-check.mjs --self-test`: ok.
- The real Privacy Filter model: **not verified yet** - see below.

## What is not proven yet

- **The real model.** BLOCKED here: `huggingface.co` is unreachable from this machine (a HEAD request for `openai/privacy-filter/config.json` hangs past the timeout; a 20-minute model run downloaded nothing), so the weights could not be loaded and the 100-case corpus was not run through Privacy Filter. No model number is written in `privacy-filter-eval.md`. The rules-only baseline is real: 100% recall on email, phone, account number and secret; 0% on names.
- **The Container.** This Cloudflare account is on the free plan: `wrangler containers list` was refused ("Deploying containers requires the Workers Paid plan"). Production needs the paid plan; local evaluation is the free-plan route the step allows.
- **Wiring into every live flow.** The module and its tests exist; the worker and MCP paths have not been changed to call it (the durable-worker files are being worked on concurrently).
- **Worker accuracy with/without masking** (needs the golden set and a model key) and **cost per 1,000 messages** (needs a Container run).

## NEEDS HUMAN (exactly what I must do)

1. Fill the action column in `docs/personal-data-flows.md` (one action + one line per flow) and the retention line; record the two hardest choices in the decision log.
2. Choose the operating point per flow once the model is measured.
3. Enable the Workers Paid plan for the Container, or accept the free-plan limitation in writing.
4. Have a qualified expert confirm the field's personal-data claims.
5. Answer the ten practice questions on my own and write the three reflection lines.
6. Commit, tag `step-31-done`, push.

## Practice questions

PENDING (mine): answer all ten on my own first, then record the score and the domains I missed here.

## Reflection

PENDING (mine, three lines in my own words): what I learned; what was hard and how I got past it; what I will learn next on my own.
