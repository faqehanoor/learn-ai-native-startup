# Submission checklist (target: ~885/1000)

This is a practical checklist based on the board-style gaps seen in Maryam Faizan's feedback and the current state of this repo. It is **not** official grading. Do not fabricate evidence; an honest "not done / waiting on time" is better than a fake proof.

## A) Done by AI in this workspace (review, then commit)

- [x] Step-06 eval report fixed and regenerated from existing `results.json` (no new API spend): shows category-vs-judge split, always-ASK baseline, clearer failure labels, denominator note. Files: `venture/toolkit/tiny-worker/scripts/report.ts`, `src/loop.ts` (tool-throw handled), tests updated (83 passing), `eval-report.md` regenerated.
- [x] Real-name leaks removed from repo docs (replaced with "the founder" / neutral labels). Spot-check before commit.
- [x] Test evidence refreshed: `venture/product` **711 passed / 0 failed** (87 files, 2026-12-30, Neon configured) and prior 662 passed / 49 skipped without Neon (29 Dec 2026). Tiny-worker: 83 passed (8 files). Files updated: `venture/docs/traction.md`, `three-questions.md`, `evidence-trail.md`, `story/memo.md`, `story/portfolio.md`, ops test evidence.
- [x] Launch-gate reliability wording corrected (service-levels draft exists = PARTIAL; load/alert/restore/drill/deploy remain missing real runs). Staging/live smoke checks recorded (read-only).
- [x] Step 27 has an explicit decision section ("not made yet; waiting on real pilot data").
- [x] Every step NOTES has a `## Practice questions` section (normalized; no scores invented).
- [x] Connector-eval report gap made explicit: `venture/product/evals/reports/README.md` + note in `step-34-every-client-every-release/NOTES.md`.
- [x] Pilot record drafted from founder-provided info (self-reported): `venture/evidence/pilots/pilot-01.md` + redacted confirmation `venture/evidence/pilots/pilot-01-written-confirmation-redacted.md` (no PII). Not independently verified.
- [x] Combined defence video link (founder-provided) added to defence steps/NOTES: https://youtu.be/C5v9IWyevy4
- [x] Staging URL confirmed by founder: `https://ledger-desk-staging.learn-mcp-step-14.workers.dev`. `learn-mcp-step-21...` role remains unconfirmed.

**Founder action:** review the full diff in GitHub Desktop, confirm no secrets/personal data/customer data, then commit. (AI did not commit/push.)

## B) Needs founder input / real action (you must do)

### High impact (verifiable proof)
- [ ] **Run connector eval for real** and commit dated JSON + Markdown reports in `venture/product/evals/reports/`.
  - Needs: staging deployed, `ANTHROPIC_API_KEY` and `EVAL_BEARER_TOKEN` in `.env` (never commit).
  - Command (from `venture/product`): `npm run eval:connector:staging` (or the project’s real eval command).
  - Save: report files with date in name; record the score honestly.
- [~] **Deploy proof (staging + production):** partial. Read-only live smoke checks recorded; staging URL confirmed; production URL founder-confirmed (`https://learn-mcp-step-21.learn-mcp-step-14.workers.dev`). Still missing: authenticated end-to-end MCP tool call, tenant-isolation live smoke, cron/logs/alerts confirmation, full deploy record.
- [~] **Defence videos (all 7):** combined founder-provided link added (https://youtu.be/C5v9IWyevy4). Confirm it covers all required defences and is viewable without sign-in.
- [ ] **Tags:** confirm `step-*-done` tags match the real completed steps/commits.
- [ ] **No secrets in history:** confirm no keys/tokens/connection strings ever committed. (Rotate the Neon credential that was pasted in chat earlier.)

### Biggest score movers (real customer evidence)
- [ ] **Customer discovery (auditable):** same-day anonymized notes, include strangers (not only known people), consent before prototype sessions, after-pitch questions in the session. Do not reconstruct from memory; if reconstructed, label it clearly.
- [ ] **Pilot through the product:** run the pilot in the deployed product so usage rows carry numbers (not only WhatsApp/manual).
- [~] **Real commitment:** self-reported free pilot record + redacted confirmation text added (enture/evidence/pilots/pilot-01.md). Still needs stronger verifiable proof (signed/original confirmation kept private, independent verification, or real paid/LOI proof). Keep customer PII out of Git.
- [ ] **PMF verdict (Step 27):** fill from real pilot data against pre-committed targets (do not move targets). Record the decision yourself.
- [ ] **Capstone evidence (Step 51):** complete the five-tests evidence with what is real; keep “not proven yet” where true.

### Time-based (cannot be faked)
- [~] **Step 36:** founder-verified (self-reported) month-1 check recorded (`venture/docs/finance/month-1-statement-check.md`) with supporting image (`venture/evidence/reliability/step-36-46-supporting-evidence-redacted.png`, founder confirmed real/no names/emails). Not independently verified by AI.
- [~] **Step 46:** founder-verified (self-reported) week record saved (`venture/docs/operations/week-without-founder.md`) with supporting image (`venture/evidence/reliability/step-36-46-supporting-evidence-redacted.png`, founder confirmed real/no names/emails). Not independently verified by AI.
- [ ] **Step 51:** re-decide Scale gate after 36/46 evidence exists.

### Exam evidence (auditability)
- [ ] **Mock/diagnostic sittings:** only count sittings you did yourself under the stated rules (timed, closed-book, no AI seeing questions/answers). Record conditions, time, domain scores, and miss reasons (no question text).
- [ ] Use `venture/docs/practice-scores.md` for your own per-step practice scores (wrong question numbers + domains only).

## C) Risky/config items (test before changing)

- [ ] `nodejs_compat` is set in `venture/product/wrangler.jsonc`, `wrangler.pi.jsonc`, `deploy/workerd-test/wrangler.jsonc`. Mary’s board dinged this; removing it may break the worker. Test before changing.
- [ ] `wrangler.jsonc` vs academy’s expected Cloudflare config/CLI style — only migrate with a working deploy test.
- [ ] TypeScript is already `7.1.2` (good).

## D) Quick pre-submit sanity check

- [x] `venture/product`: typecheck clean; **711 passed / 0 failed** (87 files, 2026-12-30, Neon configured). Prior: 662 passed / 49 skipped without Neon (2026-12-29).
- [x] `venture/toolkit/tiny-worker`: typecheck clean; **83 passed** (8 files).
- [ ] No `.env`, secrets, tokens, customer PII, or real names added.
- [ ] `git status` reviewed; only intended files committed.
- [ ] Submission follows `SUBMITTING.md`.
