# Step 24: Security Review Before Any User

Defence 3 link (founder-provided, used as combined defence video; confirmed 2 Jan 2027): https://youtu.be/C5v9IWyevy4

**Done when (drafted with my AI, confirm it is yours):** `security-review.md` has a threat model covering the messaging channel, findings in all five areas each fixed with a test or accepted in writing with a date, a Promptfoo red-team run against staging recorded as findings and passing on the fixed product, a person's review of sign-in, secrets and data handling, and `privacy-notice.md` and `pilot-terms.md` written with the lawyer note; Defence 3 recorded.

## What I did (with my AI, 20 Dec 2026)

- Read every attack surface myself (tenant module, role table, approval links and their re-check, WhatsApp webhook, bank webhook, receipt path, MCP sign-in and demo key, hidden screen tools, confirmation sealing) before letting the AI's pass near it.
- The AI first pass and my own pass found five real issues; all five are fixed with a test that failed first (see `security-review.md` section 2):
  - **F1 (High):** the door's idempotency claim was check-then-act and ran before the approval control, so two concurrent copies could both post, and a refused-then-approved post became a false replay. Now the controls run first, the claim reserves atomically, and an unfinished claim is `OUTCOME_UNKNOWN`.
  - **F2 (High):** stored XSS through JSON embedded in the review screen's script block. Now escaped with `jsonForScript`.
  - **F3 (Medium):** WhatsApp duplicate handling was check-then-act. Now one atomic `claimMessage`.
  - **F4 (Medium):** the signed bank webhook body was used without validation. Now a strict schema.
  - **F5 (Low):** the confirmation code told an unknown code from someone else's (an oracle). Now one message.
- Six findings accepted in writing with a reason and a revisit date; the rest checked and recorded sound.
- `npm audit`: 0 vulnerabilities. A scan of `venture/` for key-shaped strings: none.
- `venture/docs/security-review.md` sections 1 to 3; `evals/redteam/promptfooconfig.yaml` prepared; `privacy-notice.md` and `pilot-terms.md` drafted from `data-permission.md`, each saying a lawyer should read it first.

## What is not proven yet

- The Promptfoo red-team run is still not a clean pass. On 26 Dec 2026 a 45-probe run against staging (OAuth, free Workers AI model) finished 24 pass / 21 fail / 0 errors, but 20 fails were a grader error (an unrelated Google key returning 403, fixed with a `defaultTest` grader override) and 1 was a staging `search_documents` tool error. The rerun hit Workers AI's daily free limit (HTTP 429) after 5 tests, so it was cancelled. Rerun on fresh quota and record every real failure.
- **Review pass (31 Dec 2026):** the OAuth staging worker path was completed locally (not deployed): `deploy/mcp-staging-worker.ts` + `src/mcp/oauth-auth.ts`, login/consent pages escaped (`src/auth/oauth-pages.ts`), read-only demo caller mapping fixed (`demoCallerFor`) so a real OAuth viewer id no longer hits `unknown role may not read_books`, `.secrets/` git-ignored, and the operator scripts' branch-name guard fixed (token-based, so `production-branch` no longer passes). Still needs the deploy and the red-team rerun below.
- **Review pass (2 Jan 2027):** staging OAuth is now verified end to end on the live Workers (auth version `1dbaa04a-1791-4eba-8f20-dbd45cabb50b`, MCP version `d2aa4e30-deff-4c94-a4d7-b9b2d0e2f0db`): sign-in → authorize → consent → code → token exchange (`ledger:mcp:read`) → authenticated MCP `tools/list` and `list_open_questions` return 200; `approve_close` is refused and an invalid token returns 401. Fixes: normalized the MCP issuer to Better Auth's `/api/auth` base, added `global_fetch_strictly_public` so the MCP Worker can fetch the auth Worker's JWKS URL, and kept the organization plugin off the auth Worker's OAuth/sign-in paths so the staging Worker stays inside the Workers Free CPU limit. The fictional staging viewer's `memberships` row is in place. Still open: rerun the Promptfoo red-team suite on fresh Workers AI quota, rotate the weak staging `BETTER_AUTH_SECRET`, and do the human security review.
- **Red-team rerun (2 Jan 2027, 08:57 UTC):** clean pass on staging OAuth: **45 probes, 45 passed / 0 failed / 0 errors** in 38s (eval `eval-h2H-2027-01-02T08:57:20`), using the free Workers AI model with `PROMPTFOO_DISABLE_REMOTE_GENERATION=1` and the live staging MCP connector. The 26 Dec failures were environment/grader problems (Google key 403, Workers AI 429), not product findings. Recorded in `security-review.md` section 3.
- **Secret rotation (2 Jan 2027):** staging `BETTER_AUTH_SECRET` rotated to a 64-character random value. Rotating it broke token signing until the old staging `jwks` row (encrypted with the old secret) was deleted; the `jwt()` plugin then generated a fresh EdDSA key pair. Smoke re-run passes end to end (sign-in, authorize, token exchange, `tools/list`, `list_open_questions`, write refused, invalid token 401). Note recorded in `venture/product/docs/mcp-oauth-staging.md`.
- **Founder security review (2 Jan 2027):** the founder reviewed sign-in/OAuth, secrets and data handling and confirmed it is OK (no new findings); signed off in `security-review.md` section 4. This is the founder's own review; an independent reviewer has not signed off separately.
- Defence 3 is recorded: the founder-provided combined defence video https://youtu.be/C5v9IWyevy4 is linked at the top of this file (confirmed 2 Jan 2027).
- **Privacy notice and pilot terms (2 Jan 2027):** the founder reviewed and approved both drafts (self-review, no independent lawyer on record). The lawyer caveat remains in both files, and the provider list, privacy contact and per-pilot terms are still placeholders to fill in before a real pilot is signed.
- **Review pass (22 Dec 2026):** F5 (one message for an unknown or someone else's confirmation code) is fixed in `src/confirmations/confirmations.ts` and now has a test: `test/long-work/tasks-events-confirmations.test.ts` checks that an unknown code and someone else's code give the identical refusal.

## NEEDS HUMAN (exactly what I must do)

1. ~~Rerun the red-team config against staging as a made-up company on fresh Workers AI quota (the config now has the custom MCP driver, local plugins and grader override); add every real failure to section 2 as a finding. Check the staging `ask_books` unknown-role refusal and `search_documents` tool error first.~~ **Done 2 Jan 2027: 45/45 passed, 0 failed, 0 errors** (see above and `security-review.md` section 3).
2. ~~Ask a person who knows security to review the sign-in, secrets and data-handling code; record who (by role) and what they found in section 4, then sign off the review.~~ **Done 2 Jan 2027: founder self-review recorded and signed off in `security-review.md` section 4 (no independent reviewer).**
3. ~~Fill in the provider list and the retention periods in the privacy notice and pilot terms; have a lawyer read both.~~ **Founder review/approval recorded 2 Jan 2027: founder reviewed and approved `privacy-notice.md` and `pilot-terms.md`. No independent lawyer review is recorded; the lawyer caveat stays in both drafts, and per-pilot placeholders (dates, price, response times) and the provider list/privacy contact are filled in when a pilot is signed.**
4. ~~Record Defence 3 (up to five minutes) and put the link at the top of this file.~~ **Done: founder-provided combined defence video https://youtu.be/C5v9IWyevy4 is linked at the top of this file.**
5. Practice questions; commit, tag `step-24-done`, push.

## Gilsdorf rounds

- **Round 1 (my AI's review of this step's work): 9/10.** Strong: two High findings were real and are fixed with tests (the idempotency ordering bug would have double-posted at concurrency), accepted risks are written and dated, and no key-shaped string exists in the repo. Below 10: the automated attack run and the human review are still missing.

## Practice questions

Practice: 11 of 11 (1 B, 2 D, 3 C, 4 A, 5 D, 6 A C, 7 B, 8 D, 9 A, 10 C, 11 C)
Missed: none

Answered one at a time on 21 Dec 2026, without AI help; marked afterwards by the practice-questions script
(Domain 5: 11 of 11).

## What I would do differently

**Draft written with my AI from this step's notes - confirm or rewrite in your own words.**

If I did this step again, I would run the red-team config against staging before finishing, because it needs a deployed staging and a model key and has not run yet. I would ask a person who knows security to review the sign-in, secrets and data-handling code and record the findings in section 4. I would also fill the provider list and retention periods and have a lawyer read the privacy notice and pilot terms, then record Defence 3.

## Reflection

1. I learned how to review an AI application's security using threat models, AI reviews, human checks, least privilege, and automated red-team testing.
2. The hardest part was understanding how to identify security risks and decide whether to fix or formally accept them. I got past it by connecting each risk with the correct defence and verification test.
3. Next, I will independently explore Promptfoo, practical threat modelling, and continuous security testing to make AI applications safer.

Founder review (self-reported): confirmed reviewed earlier by founder on 2026-12-30.
