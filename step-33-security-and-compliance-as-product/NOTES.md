# Step 33: Security and Compliance as Product Work

**Done when (drafted with my AI; confirm it is yours):** one named framework maps to the product, each control with its evidence or its gap and a remediation order; the audit log is append-only and readable only by the company's owner, the monthly access review reaches only that company's owner, and the retention job deletes only expired rows of one company under a decided period - each with a test; the four security documents answer every question from evidence or mark it a gap; and the deploy checklist keeps them current.

## What was done (with my AI, 21 Dec 2026)

- `product/src/compliance/` - the three controls, framework-free, Zod at every boundary:
  - `types.ts`: the audit action set (sign-in, role change, approval, export, deletion, admin action), the audit row and input, the member, the access review, the data classes and the retention policy and run.
  - `audit.ts`: the append-only audit store (memory + Neon), `recordAuditEvent` (company and actor from the caller), `recordServiceAuditEvent` (a job), `approvalAuditInput` (points at the DSoR intent and evidence, never a second copy), and `readAuditLog` (owner only, the role re-checked in the membership store).
  - `access-review.ts`: one company's members in and out (`MemberDirectory`, memory), the monthly review with counts and findings, a sender port (memory outbox), and `sendMonthlyAccessReview` (owner recipient only; recorded in the audit log).
  - `retention.ts`: the policy store (memory + Neon), the expiring-table port with a memory target, and `runRetentionJob` per company that skips a class with no policy or a still-proposal policy and records deletions in the audit log.
- `product/migrations/0008_audit_and_retention.sql`: `audit_log` with forced RLS keyed on `company_id`, an insert policy for the tenant, an owner-only select policy (Better Auth's `member`, the reader set as `app.user_id`), select+insert grants only, and a trigger that refuses update and delete even for the owner; `retention_policies` with proposal rows only. **Applied** on the Neon dev branch (owner) on 21 Dec 2026.
- `product/test/compliance/` (3 files): the store has no update or delete path and returns copies; a company reads only its own rows; a viewer, a reviewer and a non-member are refused; a stale "owner" caller whose stored role is now viewer is refused; approval entries point at the door's record; the service actor; the Neon adapter sets `app.user_id` first; the review holds only that company's members and is never sent without an owner; the retention job deletes only one company's expired rows, keeps fresh ones and B's, skips proposals and missing policies, and audits the deletion.
- `venture/docs/security/`:
  - `framework-review.md`: SOC 2 drafted as the framework (the founder decides), 32 controls mapped with file and line where possible, each marked met/partly/gap, the gaps grouped, a six-item remediation sequence, and a plain statement that it is not a certification or a legal opinion.
  - `security-page.md`: plain words for customers - tenant separation, roles, the measured privacy filter (100% on fixed formats, 0% on names for the rules-only baseline; the model is unmeasured, never called anonymization), encryption, audit, retention (proposals), deletion, what is not claimed, and a report-address placeholder.
  - `subprocessors.md`: Cloudflare (including the Container host), Neon, Google, OpenRouter, Anthropic, OpenAI (not a subprocessor), Meta/WhatsApp, Stripe (planned) and the expert reviewer, each with what it sees, where, a verified link and its status; no DPA is signed.
  - `questionnaire.md`: 48 standard questions, each answered with evidence or marked GAP.
- `product/docs/deploy.md`: a before-every-deploy line to keep the security page, subprocessor list and questionnaire current.

## Test results (21 Dec 2026)

- `npx vitest run test/compliance` in `venture/product`: **3 files, 27 tests passed**.
- The full product suite (`npx vitest run`, final run): **43 files passed, 9 skipped; 307 tests passed, 39 skipped** (the suite grows as other steps land; the skipped ones are the Neon integration tests that need my database).
- `npx tsc --noEmit` in `venture/product`: clean.

## What is not proven yet

- **The migration.** `0008_audit_and_retention.sql` is applied on the Neon dev branch (owner, 21 Dec 2026). Its owner-only read policy, its append-only trigger and its grants are now exercised by `test/compliance/audit-neon.integration.test.ts` (2 passed on the real branch, assertions as `ledger_worker`): insert per company, the owner reads its own rows only, a viewer and another company's owner read nothing, a cross-company write is refused, update and delete are refused for the worker and for the owner, and the retention policy table is read-only to the worker. The Neon stores' fake-client tests stay as they are.
- **The live wiring.** The audit log is not called from the real sign-in, role-change, export or deletion paths yet (those files are outside this step's scope). The access review is not scheduled or delivered, and the retention job is not on a Cron Trigger; the real product tables have no retention target yet.
- **The retention periods** are proposals in the policy table; the job deliberately deletes nothing under a proposal.
- **The documents** are preparation: no auditor, lawyer or qualified person has reviewed them, and the framework is a draft choice. No certification or customer exists, and none is claimed.
- **The privacy filter's model recall** is still unmeasured (`privacy-filter-eval.md`); only the rules-only baseline has numbers.
- The subprocessor DPAs, provider data settings and regions are unconfirmed.

## NEEDS HUMAN (exactly what I must do)

1. Decide the framework (SOC 2 drafted, or another) and record it in `venture/docs/decision-log.md`; have a qualified person review the mapping before any customer sees it.
2. Review the applied `0008` (the read policy, the trigger and the grants) and the retention targets.
3. Wire the audit events (sign-in, role change, export, deletion), the monthly access review and the daily retention job into the worker and its Cron Trigger; deploy to staging.
4. Decide the retention periods per data class (change the proposal rows to `decided_by = 'founder'`), and the audit log's own archival.
5. Sign the DPAs, confirm each provider's training/retention setting and region, and finish the subprocessor list.
6. Fill in the security contact address; have a lawyer read the privacy notice and the questionnaire; extend the pilot terms with the audit right if buyers ask.
7. Answer the eleven practice questions on my own and write the three reflection lines.
8. Commit, tag `step-33-done`, push.

## Practice questions

PENDING (mine): answer all eleven on my own first, then record the score and the domains I missed here.

## Reflection

PENDING (mine, three lines in my own words): what I learned; what was hard and how I got past it; what I will learn next on my own.
