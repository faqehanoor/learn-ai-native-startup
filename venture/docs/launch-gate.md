# Launch gate (Step 42)

**Founder:** the founder (name kept out of the repo)  
**Drafted:** 2026-12-29 (with co-founder AI, from repo evidence only).  
**Status:** CONFIRMED by founder (2026-12-29). Remaining evidence items have founder-approved draft templates ready to run/fill; real evidence is still pending. Defence 6 recording link still to be added to `step-42-the-founder-operating-system/NOTES.md`.

> This gate is defended with evidence. No numbers are invented. Where evidence is missing, it is marked MISSING/PENDING. Draft templates are provided for missing items but are **not evidence** until filled with real data/runs and confirmed by the founder. An independent second-AI investor review was completed on 2026-12-29 (`venture/docs/launch-gate-independent-review.md`) and agrees with STAY IN LAUNCH. Fabricated evidence would fail this step; an honest "stay in Launch" passes the gate when the evidence supports it.

## The Launch gate (three parts)

| Part | Passes when | Evidence verdict | Decision |
|---|---|---|---|
| **1. Repeatable growth with known unit economics** | One channel brings customers at a known CAC, and LTV and payback are known and defensible | **NOT PASSING** — channel chosen, 1/3 experiments run, 0 pilots, 0 paying, CAC/LTV/payback unknown | Stay in Launch |
| **2. A product that holds production load** | Load, service levels, alerts, restores and a drill, all evidenced | **NOT PASSING** — no load/SLO/alert/restore/drill evidence in repo | Stay in Launch |
| **3. Operations that run without the founder** | The routine runs on schedule and by written rules; you can name what you stopped doing | **PARTIAL / NOT PASSING** — rules and tested code exist; not running end-to-end in production, no "week without founder" evidence | Stay in Launch |

**Overall decision:** **STAY IN LAUNCH** and fix what’s missing before Scale. (Founder confirmed, 2026-12-29.)

---

## Part 1 — Repeatable growth with known unit economics

**Question:** Is there one channel that brings customers at a known CAC, with LTV and payback known and defensible?

### Evidence for
- One channel chosen and logged (founder decision, provisional): outbound DMs to independent retail shop owners. Evidence: `venture/docs/channel.md`; `venture/docs/decision-log.md` (2026-12-27 channel bet row).
- Experiment plans exist (3) with hypotheses/confirm-refute numbers written before run: `venture/evidence/channel/experiment-01.md`, `experiment-02.md`, `experiment-03.md` (founder confirmed 2026-12-29).
- Outreach system drafted (not sent automatically): templates, max 2 follow-ups, approval gate, Git-safe tracker, cron batch-draft wiring. Evidence: `venture/docs/outreach.md`, `venture/evidence/channel/tracker.csv`, `venture/product/src/outreach/batch.ts`.
- Experiment 01 ran (founder-reported, partial): 20 sent / 10 replies (50% reply rate = engagement signal) / 5 meaningful conversations (25% of contacts, stronger signal) / >=1 demo interest (not a pilot commitment); 0 pilots, 0 paying. Evidence: `venture/evidence/channel/experiment-01.md`, `venture/docs/funnel.md`.
- CAC inputs partially known (exp-01 only): 3 hrs × PKR 3,560/hr = PKR 10,680; money spent PKR 0 (founder-confirmed). This is a valid **experiment-cost estimate**, not an established CAC (no customer acquired). Evidence: `venture/docs/funnel.md`, `venture/evidence/channel/experiment-01.md`.
- Unit-economics model exists with labels (measured/quoted/estimated/PENDING) and tested code: `venture/docs/unit-economics.md`, `venture/docs/first-price.md`, `venture/product/docs/cost-report.md`, `venture/product/src/reports/contribution.ts`.

### Evidence against / missing (blocking)
- **Repeatable channel proof: MISSING.** Only 1 of 3 experiments ran. Call → Pilot = 0/5, Pilot → Paying = 0/0. No customer won. The reply rate shows engagement, not willingness to pay. (`venture/docs/funnel.md`)
- **CAC not computable: MISSING.** Customers won = 0, so CAC = PKR 10,680 / 0 (undefined). The PKR 10,680 is an experiment-cost estimate only; reporting CAC as 0 would be false. (`venture/docs/funnel.md`, `venture/docs/unit-economics.md`)
- **LTV unknown: MISSING.** No pilot month, no paying customer, no revenue, no retention/churn measured. (`venture/docs/unit-economics.md`, `venture/docs/metrics.md` targets unmeasured)
- **Payback unknown: MISSING.** Payback = CAC / monthly contribution; both CAC and measured contribution are unknown. (`venture/docs/unit-economics.md`)
- **Experiments 02–03 not run: MISSING.** No comparison/consistency across 3 experiments.
- **Evidence quality gap:** exp-01 is a founder-reported summary; raw per-contact logs/consent notes not attached in repo (partial evidence). No pilot commitment confirmed.
- **Price untested:** PKR 2,500/shop/month is a hypothesis (willingness to pay unproven; only market signals).

**Verdict:** NOT PASSING. A channel exists, but repeatability, CAC, LTV, and payback are not known/defensible from real data.

---

## Part 2 — A product that holds production load

**Question:** Are load, service levels, alerts, restores and a drill all evidenced?

### Evidence for
- Product has tested code paths and operational artifacts in the repo (ops weekly brief/service-levels code, privacy/tenant/deletion tests exist). Evidence: `venture/product/src/operations/`, `venture/product/test/`, `venture/docs/operations/cadence.md`.
- Local ops test run recorded (code/test evidence only, not load/SLO/alert/restore evidence): `venture/evidence/reliability/ops-tests-run.md`.
- Security/privacy/tenant rules are documented (RLS, tenant key from sign-in, idempotency, no secrets in repo). Evidence: `venture/product/CLAUDE.md`, `venture/CLAUDE.md`.

### Evidence against / missing (blocking)
- **Load evidence: MISSING (no real run).** A draft template exists (`venture/evidence/reliability/load-test.md`, PENDING REAL RUN) and is not evidence.
- **Service-levels/SLOs: PARTIAL.** A draft service-level document exists (`venture/docs/service-levels.md`), but there is no measured SLO performance from a running deployment.
- **Alert evidence: MISSING (no real config/run).** Draft template only (`venture/evidence/reliability/alerts.md`, PENDING REAL CONFIG).
- **Restore evidence: MISSING (no real restore).** Draft template only (`venture/evidence/reliability/restore-drill.md`, PENDING REAL DRILL).
- **Drill evidence: MISSING (no real drill).** Draft template only (`venture/evidence/reliability/restore-drill.md`, PENDING REAL DRILL).
- **Staging/production deploy report: PARTIAL (live smoke check only).** Read-only smoke checks were recorded on 2026-12-29 (`venture/evidence/reliability/staging-deploy-report.md`): the checked endpoints were live and unauthenticated/mis-scoped requests were rejected as expected. `ledger-desk-staging...` is founder-confirmed as **staging** (matches repo config). `learn-mcp-step-21...` is founder-confirmed as **production** (self-reported). Still missing: full deploy record, authenticated end-to-end flow, tenant-isolation smoke check on live deploy, cron/logs/alerts confirmation, and stronger production verification proof.
- Weekly brief cron/handler is wired in code but not deployed/configured with real adapters/sender (staging-only env-JSON path noted). Evidence: `venture/product/src/operations/weekly-brief.ts`, `brief-runner.ts`.

**Verdict:** NOT PASSING (evidence missing). Code/tests exist, but the required production-hold evidence (load, SLOs, alerts, restore, drill) is not present.

---

## Part 3 — Operations that run without the founder

**Question:** Does the routine run on schedule and by written rules, and can the founder name what she stopped doing?

### Evidence for
- Founder time audit completed and sorted (automate/delegate/founder-only) with challenges to founder-only items. Evidence: `venture/docs/operations/founder-audit.md`.
- Written operating rules exist: sprint cadence/rhythm, spec template (with scope evidence rule + tenant/cost impact), and bug-triage decision tree (cross-tenant leak = S1/top rule). Evidence: `venture/docs/operations/cadence.md`, `venture/docs/operations/spec-template.md`, `venture/docs/operations/bug-triage.md`.
- Weekly metrics brief built in code (pure + runner, per-company reads, no customer names) with tests passing (19 tests) and Monday cron wired. Evidence: `venture/product/src/operations/weekly-brief.ts`, `venture/product/src/operations/brief-runner.ts`, `venture/product/wrangler.jsonc` (Monday 08:00 UTC cron as noted in cadence).
- Outreach batch drafting runs by rule/cron draft (no auto-send; founder approval required). Evidence: `venture/product/src/outreach/batch.ts`, `venture/docs/outreach.md`.
- Founder can name what is designed to stop being manual (from audit): manual weekly number-pull/funnel-CAC math, routine batch drafting/status-count prep, routine triage first-sort (by rule) — once systems are actually running.

### Evidence against / missing (blocking)
- **Not running end-to-end without founder yet:** weekly brief is not deployed with real per-company RLS usage source + real email sender; outreach cron draft also needs configured tracker input and still requires human send. A scheduled job in code is not the same as a functioning scheduled business process.
- **“Week without founder” evidence: MISSING.** No record showing the routine actually ran for a week without manual intervention. (`venture/docs/operations/week-away.md` is a draft template, not evidence.)
- **Audit has [CONFIRM/EDIT] rows:** the log was founder-confirmed as a draft but contains placeholders.
- **Delegation not in effect:** delegate roles/rules are written but no delegate/worker is actually handling them.

**Verdict:** PARTIAL / NOT PASSING (yet). Rules and tested code exist, but “runs without you” is not fully evidenced in production. (Designed/partially automated ≠ removed from the founder's routine.)

---

## Strongest case that I’m not ready for Scale

Ledger Desk is **not ready for Scale** because the Launch gate fails on evidence, not intent. There is no repeatable growth engine: only 1 of 3 experiments ran, it produced 0 pilots and 0 paying customers, CAC cannot be computed, and LTV/payback are unknown (no pilot month, no revenue). The product’s ability to hold production load is unproven — there are no load results, no SLOs/alerts, and no restore/drill evidence in the repo. Operations are only partially systematized: the brief and outreach draft are coded/tested, but not running end-to-end in production, and there is no evidence of a week where routine work ran without founder action. Scaling now would scale uncertainty (and support burden) before the channel, economics, reliability, and operating rhythm are real.

## Strongest case for going to Scale anyway (and why it fails)

The foundations exist: one channel is chosen, the outreach system is rule-bound, the cost/unit-economics model is built, ops rules are written, and the weekly brief is coded and tested. Going to Scale could force faster learning. **Why this fails:** Scale would amplify an unproven channel (0 paying customers), unknown economics (no CAC/LTV/payback), and unproven reliability (no load/restore/drill). The missing items are evidence gaps, not polish — they are exactly what the Launch gate requires.

## What would change this (go-to-Scale checklist)

- [ ] Run experiments 02–03 with logged/consented evidence; record every stage in `venture/evidence/channel/tracker.csv` / `venture/docs/funnel.md` (draft pack: `venture/evidence/channel/repeatable-channel-proof.md`).
- [ ] Get at least pilot commitments and one paying customer from the channel.
- [ ] Compute CAC from real data (money spent + founder time at stated rate / customers won). Record in `venture/docs/funnel.md` and `venture/docs/unit-economics.md`.
- [ ] Measure LTV and payback from a real pilot month (revenue, contribution, retention/churn). Update `venture/docs/unit-economics.md`.
- [ ] Produce load test results and publish SLOs (`venture/docs/service-levels.md`, draft; evidence: `venture/evidence/reliability/load-test.md`).
- [ ] Configure alerts and capture alert/run evidence (`venture/evidence/reliability/alerts.md`).
- [ ] Run and document a backup restore and an incident/restore drill (`venture/evidence/reliability/restore-drill.md`).
- [ ] Record staging/production deploy evidence (`venture/evidence/reliability/staging-deploy-report.md`).
- [ ] Deploy/configure the weekly brief with real per-company RLS usage source + real email sender; confirm Monday delivery.
- [ ] Show one full week of routine operation by rule/schedule with founder only on approvals/decisions (`venture/docs/operations/week-without-founder.md`; `week-away.md` template also exists).
- [ ] Complete a second-AI review of this gate and record Defence 6 (`venture/docs/operations/defence-6-draft.md`; paste link at top of `step-42-the-founder-operating-system/NOTES.md`).

## Founder decision (confirmed)

- **Decision:** **STAY IN LAUNCH** (do not go to Scale yet).
- **Who decided:** the founder. AI co-founder drafted this gate from repo evidence and argued the other side; the decision is the founder's.
- **Why (evidence):** Parts 1 and 2 fail on missing evidence; Part 3 is partial. No repeatable channel/CAC/LTV/payback from real data, no load/SLO/alerts/restore/drill evidence, and no "week without founder" evidence. See the three part verdicts above.
- **Strongest argument against this decision:** Foundations exist (rules, tested code, partial channel signal) so staying in Launch too long could slow learning; a controlled pilot push could generate the missing economic evidence faster.
- **One thing I stopped doing myself (designed; partially automated, not yet fully removed):** Manual weekly number-pull and funnel/CAC math as a hand-compiled task — the weekly metrics brief (`venture/product/src/operations/weekly-brief.ts`, `brief-runner.ts`) and funnel summary (`venture/docs/funnel.md`) are built to compute/report from inputs on a schedule/by rule. I still supply inputs and approve decisions; once the brief is deployed with real per-company RLS source + sender and runs for a real week, I stop compiling the weekly numbers myself.
- **Date confirmed:** 2026-12-29

## Independent review weighed (second AI)

Review: `venture/docs/launch-gate-independent-review.md` (2026-12-29, independent investor/operational review). Verdict: agrees **STAY IN LAUNCH**.

Key points accepted into this gate:
- Reply rate is an engagement signal, not proof of demand/payment; 5 meaningful conversations with 0 pilots is the key commercial signal.
- The PKR 10,680 figure is an experiment-cost estimate, not an established CAC.
- Code/tests/scheduled wiring are not the same as proven production operations; "stopped doing manually" is clarified as designed/partially automated until deployed and evidenced.
- Next phase should be a controlled, safe paid pilot and actual delivery economics — not just more documentation (while keeping minimum financial-data safeguards).

Key challenge kept in view: do not confuse readiness to scale with readiness to sell.

## Defence 6 (to record)

Record Defence 6 (up to 5 minutes). Put the link at the top of `step-42-the-founder-operating-system/NOTES.md`.

**Talk track (evidence-backed):**
1. **Part 1 — Growth / unit economics (NOT PASSING):** one channel chosen (outbound DMs, `venture/docs/channel.md`). 1 of 3 experiments ran: 20 contacts → 10 replies → 5 meaningful conversations → 0 pilots → 0 paying (`venture/docs/funnel.md`). CAC cannot be computed (PKR 10,680 cost / 0 customers). LTV/payback unknown (no pilot month, no revenue; `venture/docs/unit-economics.md`).
2. **Part 2 — Holds production load (NOT PASSING):** code/tests exist, but no load, SLO, alert, restore, or drill evidence in the repo. `service-levels.md` / deploy report missing.
3. **Part 3 — Runs without founder (PARTIAL):** founder audit sorted 2 weeks of work (`venture/docs/operations/founder-audit.md`); cadence/spec/bug-triage rules written (`venture/docs/operations/`). Weekly brief is coded/tested (19 tests) and cron-wired, but not deployed end-to-end with real RLS source + sender; no "week without founder" evidence (`week-away.md` is a template).
4. **Decision:** Stay in Launch. **Strongest argument against:** foundations exist, so waiting could slow learning — but scaling without evidence would scale uncertainty.
5. **One thing I stopped doing myself:** manual weekly number-pull/funnel-CAC math (brief + funnel now rule/schedule-driven; founder approves decisions).

## Evidence index

- Growth/channel: `venture/docs/channel.md`, `venture/docs/outreach.md`, `venture/docs/funnel.md`, `venture/evidence/channel/experiment-01..03.md`, `venture/evidence/channel/tracker.csv`, `venture/evidence/channel/repeatable-channel-proof.md` (DRAFT), `venture/docs/decision-log.md` (2026-12-27, 2026-12-29)
- Unit economics: `venture/docs/unit-economics.md`, `venture/docs/first-price.md`, `venture/product/docs/cost-report.md`, `venture/product/src/reports/contribution.ts`
- Operations: `venture/docs/operations/founder-audit.md`, `venture/docs/operations/cadence.md`, `venture/docs/operations/spec-template.md`, `venture/docs/operations/bug-triage.md`, `venture/docs/operations/week-away.md` (template), `venture/docs/operations/week-without-founder.md` (DRAFT evidence form)
- Brief code/tests: `venture/product/src/operations/weekly-brief.ts`, `venture/product/src/operations/brief-runner.ts`
- Reliability drafts (approved as templates, real evidence pending): `venture/docs/service-levels.md`, `venture/evidence/reliability/load-test.md`, `venture/evidence/reliability/alerts.md`, `venture/evidence/reliability/restore-drill.md`, `venture/evidence/reliability/staging-deploy-report.md`
- Independent investor review (second-AI review, 2026-12-29): `venture/docs/launch-gate-independent-review.md` — agrees STAY IN LAUNCH; flags engagement-vs-payment gap, premature automation claim, code-vs-operations overstatement, and need for safe paid pilot + actual delivery economics.
- Defence 6 draft (approved as draft, recording pending): `venture/docs/operations/defence-6-draft.md`
- Ops test run (real): `venture/evidence/reliability/ops-tests-run.md` (3 files, 19 tests passed, 2026-12-29)
- Still missing as real evidence (not fabricated): repeatable channel proof from 3 real runs; CAC/LTV/payback from real data; real load/SLO/alert/restore/drill results; real week-without-founder run; Defence 6 recording.
