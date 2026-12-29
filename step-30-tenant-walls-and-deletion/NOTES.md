# Step 30: Tenant Walls and Deletion

**Done when (confirmed by me):** `stores.md` lists every store with its tenant key and deletion method, each customer's connectors use only its own credentials (with a test), the cross-tenant suite covers every store and runs in CI, the injected-invoice attack fails with a test, `delete-conversation.ts` and `delete-company.ts` delete with a lineage record and verify each store, case-file personal content is erased with an appended erasure record (never by rewriting history), and `deletion.md` says honestly what can't be deleted.

## What I did (with my AI, 20 Dec 2026; updated 29 Dec 2026)

- `venture/product/docs/stores.md`: every store we control and every store we don't, with what it holds, its tenant key (flagging the ones without a tenant-scoped deletion) and how it is deleted.
- `venture/product/src/tenant/connectors.ts`: per-company connector credentials by reference (never the secret), resolved only for the assignment's own company; a revoked connection is refused. `venture/product/src/platform/control-plane.ts`: `resolveConnector(...)` wires connector resolution to the assignment's company (workers/assignments can only use that company's own connection). `venture/product/src/tenant/receipts.ts`: R2 receipt keys built from the caller's own prefix, so another company's file is never even addressed.
- `venture/product/src/deletion/deletion.ts`: generic deletion over stores, a lineage record (removed, remaining, what couldn't be deleted, what is kept and why), verification after each store, and an incomplete record when anything remains. Case-file erasure keeps the shape and the decisions and appends an erasure record. The in-memory deletion world/targets were expanded to cover every store in `stores.md` (including coordinator DO, connector credential refs, approvals, idempotency keys, confirmation codes, search docs/passages, and append-only case/door personal-content erasure targets).
- `venture/product/src/casefile/`: `erase` and the store's `eraseContent` (the one deletion mutation; supersede stays the only edit).
- `venture/product/scripts/delete-company.ts`, `venture/product/scripts/delete-conversation.ts`: dry runs on the made-up world that print the lineage and verification; `--confirm` needs the deploy adapters.
- `venture/product/docs/deletion.md`: what deletion covers, what it doesn't (messaging platform copies, model provider records, AI Gateway/Worker-MCP logs, backups/platform copies, legally required records), how a customer asks, and the founder-confirmed retention periods (recorded in `venture/docs/decision-log.md`, 29 Dec 2026).
- Tests:
  - `venture/product/test/cross-tenant/isolation.test.ts` (19): two made-up companies across the door/rows, case file, MCP, injected-invoice attack (text returns as data; other company data never returns), screen drafts, usage, events, tasks, confirmations, public API, R2 receipts, placeholder mapping, approval links, WhatsApp webhook routing (number linked to company A routes to A only), Workflows (company-scoped process IDs), rate limiter/caches isolation, search store, skills store, API key revoke isolation, and connector credentials (worker for company A can never use company B's connection, including via ControlPlane assignment resolution).
  - `venture/product/test/deletion/deletion.test.ts` (4): delete one company from every store with verification and lineage while the other is untouched; an undeletable store marks the record incomplete; case-file erasure with an erasure record, idempotent, decisions kept; per-company connectors.
- `.github/workflows/ci.yml` runs `npm test` (which includes `test/cross-tenant/`) on every push/PR.

Dry-run proof (made-up company, in-memory world, no real data): `npx tsx scripts/delete-company.ts --company made-up-co --requested-by owner --dry-run` -> `complete: true`, every store `remaining: 0`, lineage recorded (id `lineage-dfb059aa-4db2-414d-b6ca-01c092ebdd29`). `npx tsx scripts/delete-conversation.ts --company made-up-co --conversation c1 --requested-by owner --dry-run` -> `complete: true` (id `lineage-a0c57674-7a4c-4be1-863a-1153257e0b35`).

## What is not proven yet

- The suite runs against in-memory stores shaped like their Neon/R2/DO counterparts; the Neon RLS integration test still needs my branch/credentials.
- No deployed deletion adapters for real Neon/R2/Durable Objects yet, so `--confirm` is refused by design. The "run on a Neon branch from staging" proof was not executed here (no staging adapters/credentials); dry-run lineage/verification was executed.
- Backup/platform-copy rotation period must be set at deploy and written in `deletion.md` before the first pilot.

## NEEDS HUMAN (exactly what I must do)

1. ~~Choose the retention periods in `deletion.md` and log them in `venture/docs/decision-log.md` (this is my decision, written before my AI's).~~ Confirmed 29 Dec 2026 (decision log row added; `deletion.md` updated).
2. Build the deploy-time deletion adapters (Neon, R2, Durable Objects) and run the deletion of a made-up company on a Neon branch from staging; keep the lineage output.
3. Make the CI check required for merging to `main` in the fork's settings.
4. Practice questions; commit, tag `step-30-done`, push.

## Gilsdorf rounds

- **Round 1 (my AI's review of this step's work): 9/10.** Strong: the cross-tenant suite covers every store the core has and includes the injected-invoice attack; deletion verifies and admits what remains; erasure keeps history. Below 10: no deployed adapter and the retention periods are not chosen.
- **Round 2 (after 29 Dec 2026 updates): 9/10.** Strong: suite expanded to 19 tests covering approval links, WhatsApp webhook routing, workflows, caches/rate limiter, search, skills, API key revocation, and per-company connector resolution via ControlPlane; deletion world/scripts cover every store in `stores.md`; dry-run lineage/verification executed for a made-up company; retention periods decided by founder and recorded. Below 10: no real Neon/R2/DO staging deletion run, and backup rotation period not set.

## Practice questions

Practice: 11 of 11 (1 B, 2 C D, 3 A, 4 C, 5 B, 6 A, 7 D, 8 C, 9 A, 10 D, 11 D)
Missed: none

Answered one at a time on 21 Dec 2026, without AI help; marked afterwards by the practice-questions script
(Domain 4: 11 of 11).

## What I would do differently

If I did this step again, I would build the deploy-time deletion adapters first, because the scripts only dry-run against in-memory stores today. I would run the deletion of a made-up company on a Neon branch from staging and keep the lineage output. I would also choose the retention periods in `deletion.md` myself and log them before building on them, and make the CI check required for merging.

## Reflection

1. I learned how to maintain tenant isolation across every data store, manage customer-specific credentials, and handle secure data deletion using lineage records and erasure proofs.
2. The hardest part was understanding that customer data can exist in many places beyond the main database, such as files, workflows, Durable Objects, and logs. I got past it by following the complete data lineage and testing every store for cross-tenant access.
3. Next, I will independently explore data lifecycle management, automated deletion verification, and continuous cross-tenant security testing.

Founder review (self-reported): confirmed reviewed earlier by founder on 2026-12-30.
