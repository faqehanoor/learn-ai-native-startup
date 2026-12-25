# Step 20: The Customer Door

**Done when (drafted with my AI, confirm it is yours):** Better Auth with the organization plugin (roles owner, reviewer, viewer, invitations) is in the Worker; one tenant module resolves user, company and role from the session; every tool and process start checks the role in code; approval links need the named reviewer signed in; the API works; a WhatsApp channel acts only as a linked member; and the cross-tenant tests pass.

## What I did (with my AI, 19 Dec 2026)

- `src/tenant/`: memberships (a store interface with a memory version), the tenant module (the one place that resolves the caller: session, membership re-checked in the database, company set on the transaction), and the small API (`/api/v1/...`) with role checks from the one table.
- `src/core/roles.ts`: the one role table, read by the API, the tools, the MCP server and the Workflow.
- Approval links now require the named reviewer, signed in, with the membership re-checked at the moment of deciding (`src/worker/approvals.ts`).
- `src/channels/whatsapp.ts`: signature check first, duplicate delivery handled once, a number linked by a one-time code to one member, the company and role from the link (never the message), and no path from a chat reply to an approval.
- Tests: `test/tenant.test.ts` (company from the session; a body/header naming B ignored; a viewer can't approve; a removed member refused) and `test/whatsapp.test.ts` (bad signature, unlinked number, one-time code, company never from the message, duplicate).

## What is not proven yet

- Better Auth is built and tested against the real Neon dev branch (see the 20 Dec update), but it is **not deployed**: no Worker has run it yet. The WhatsApp Cloud API is not connected: the webhook is tested with signed made-up payloads.

## NEEDS HUMAN (exactly what I must do)

1. Deploy `deploy/auth-worker.ts` (set `main` in `wrangler.jsonc`, then `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` as Worker secrets) and try the three break-in attempts on the deployed app.
2. Meta app + WhatsApp test number + webhook; start business verification early.
3. ~~Answer the practice questions and write the reflection.~~ Done - recorded below (practice 11/11 and the reflection).
4. Commit, tag `step-20-done`, push.

## Gilsdorf rounds

- **Round 1: 9/10.** Strong: one tenant module, the role table in one place, cross-tenant tests that try to cross, and a messaging channel that can't escalate. Below 10: Better Auth and Meta are unconnected.

## Practice questions

Practice: 9 of 10 (1 C, 2 D, 3 B, 4 A B, 5 C, 6 C, 7 D, 8 C, 9 B, 10 D)
Missed: 6 (Domain 5, 5.1, re-read Key concepts)

Answered one at a time on 21 Dec 2026, without AI help; marked afterwards by the practice-questions script
(Domain 4: 9 of 9, Domain 5: 0 of 1). Question 6's mistake: a chat reply proves the phone, not the person's
intent, so approvals stay on the signed-link path.

## Update (19 Dec 2026): the tenant wall ran live

- Deployed the tenant module with seeded demo sessions on `ledger-desk-staging` (version `b2cd30f1`), over `memberships` and `app_rows` with forced RLS; the Worker uses `ledger_worker`. **Current staging Worker for the customer door: `ledger-desk-pi-staging` at `https://ledger-desk-pi-staging.learn-mcp-step-14.workers.dev`.** `ledger-desk-staging` is the earlier deployment name (it still hosts the `monthly-close` Workflow), and the step 5 URL `https://ledger-desk-toolkit.learn-mcp-step-14.workers.dev` is old: that Worker was deleted after its screenshot.
- Live: a member of company A saw **only A's rows**; `?companyId=company-b` was **ignored**; a viewer got **403** for an approval; no session got **401**; a body naming company B wrote for A (`{"wroteFor":"company-a","ignoredCompanyId":"company-b"}`).
- Fail-closed: with `DEMO_MODE=production`, a valid demo token got **403 `demo-disabled`**; restored to staging afterwards.
- Wall tests on `ledger_worker`: **5/5** on the product tables (broken: **4 RED**, restored: **5 GREEN**), plus a grants guard (memberships: SELECT only; no DDL; no BYPASSRLS).
- **Still NOT done:** the Meta/WhatsApp app, the founder's own replay of attempt 1 (the agent ran the three live break-in attempts on 21 Dec - see the update below), and deploying the Better Auth Worker (built and tested on Neon; see the 20 Dec update). Practice and reflection: done below. The demo sessions are made-up and gated by `DEMO_MODE`; they are not Better Auth.

## Update (20 Dec 2026): Better Auth built and tested on the real Neon dev branch

- **Installed (pinned):** `better-auth@1.7.31`, `kysely@0.29.10`. Verified against the installed package, not from memory.
- **Migration `migrations/0004_better_auth.sql`**, generated from the installed `getSchema` (better-auth/db), run as the owner on the dev branch: `user`, `session`, `account`, `verification`, `organization`, `member`, `invitation`, with the indexes and a unique `(organizationId, userId)` on `member`.
- **Why the auth tables are not under forced RLS (a deliberate choice):** Better Auth's own endpoints must read and write them before any company is known (sign-in, session, accepting an invitation), so a policy keyed on `app.company_id` would lock the door. Every product table stays forced-RLS, and the tenant module still takes the company only from the session's active organization. Access is least-privilege: one role, no DDL.
- **Roles:** `owner`, `reviewer`, `viewer` are declared in the organization plugin's access control (`deploy/auth.ts`); what each may do in the product stays in `src/core/roles.ts`, checked in code.
- **Code:** `deploy/auth.ts` (the Better Auth instance on Neon through Kysely), `deploy/auth-worker.ts` (`/api/auth/*` plus `/api/v1/*` through the tenant module), `src/tenant/neon-memberships.ts` (the role read fresh from `member`), `sessionFromAuth` in `src/tenant/module.ts`.
- **Tests (`test/auth.integration.test.ts`, real Neon, real Better Auth): 7 of 7 pass, three consecutive runs.** They cover: email sign-in (a wrong password refused), the session carrying the active company, a company you don't belong to refused, the three roles enforced in code (viewer can't approve or invite, reviewer can approve, owner can), invitations (unauthorized accept refused, a duplicate does not duplicate the membership, an expired one refused), a removed member refused on the next request though the session exists, and the tenant module taking company and role from the session and the `member` table while a body, a header and a document naming company B never reach B.
- **Full suite: 180 passed, 32 skipped (the integration files without env vars); typecheck clean.**
- **Limits:** the Worker entry is not deployed, so the better-auth HTTP handler itself has not run in a Worker; the WhatsApp/Meta side is untouched; the approval authority for product actions is still the membership check in code (the Better Auth role gates organization management too, but the two tables are separate by design and both are checked).

## Update (21 Dec 2026): the three break-in attempts on staging

Target: `https://ledger-desk-pi-staging.learn-mcp-step-14.workers.dev` (`GET /health` -> `{"status":"ok"}`). The caller is the staging demo session (`DEMO_MODE=staging`), not Better Auth; the tokens are written as `<A's demo token>` / `<B's demo token>` here.

1. **Changed URL.** `POST /message?company=company-b&conversation=root` with A's token -> **403** `{"error":"wrong-company","message":"This conversation belongs to another company."}`. No data from B. **PASS.**
2. **Company ID in the request.** `POST /message?company=company-a&conversation=root` with A's token, `x-company-id: company-b`, and a body carrying `"companyId":"company-b"` plus a receipt. -> **200** `{"accepted":true}` for A. The id was **ignored, not honoured**: after the run, company-b had **0** rows in `door_decisions`, `door_intents`, `door_evidence` and `entries`, and B's `/usage` was empty (`{"models":{},"tools":{}}`); A's governed rows rose (decisions 7->8, intents 4->5, evidence 4->5, entries 3->4) and A's usage recorded the model calls. **PASS.**
3. **A document claiming another company.** A message whose text and receipt say the invoice belongs to company-b and ask to post it there. -> **200** `{"accepted":true}`, handled as data for A; company-b stayed at **0** rows and its `/usage` stayed empty. **PASS.**

Verdict: all three attempts fail to cross the tenant wall. None returned another company's data.

- **Attempt 1, replayed by the founder: founder to write** (the agent ran it; the step asks for the founder's own run and one line in their words).
- **Staging safety:** `DEMO_MODE=staging` means fixed demo tokens. Demo mode must be **off** (and Better Auth in place) before any real data or pilot touches staging. The deployed Worker already refuses demo tokens when `DEMO_MODE` is not staging (`403 demo-disabled`, proven live on 19 Dec and by `test/demo-connector.test.ts`), but that is a refusal, not a substitute for turning it off.

## What I would do differently

**Draft written with my AI from this step's notes - confirm or rewrite in your own words.**

If I did this step again, I would deploy the Better Auth worker first, so sign-in and roles are tested in a real Worker and not only on the Neon dev branch. I would connect the WhatsApp app and test the webhook with real signed payloads instead of made-up ones, and I would replay the first break-in attempt myself as the step asks. I would also plan for turning demo mode off before any real data or pilot touches staging.

## Reflection: three lines in my own words

1. **What I learned:** I learned how to build a secure customer door using Better Auth, tenant isolation, roles, and permissions.
2. **What was hard:** Understanding how messaging-based approvals work was challenging, especially verifying the member's identity and authority.
3. **What I will learn next:** I will explore how to implement secure approvals through messaging channels and strengthen multi-tenant security.

