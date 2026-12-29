# Launch gate (Step 42)

**Founder:** Faqeha Noor  
**Drafted:** 2026-12-29 (with co-founder AI, from repo evidence only).  
**Status:** DRAFT — founder decides. Not a pass/fail claim.

> This gate is defended with evidence. No numbers are invented. Where evidence is missing, it is marked PENDING. A second AI should review this document (per the Panaversity method) before the founder records the decision/Defence 6.

## The Launch gate (three parts)

| Part | Passes when | My proposal | Decision (founder) |
|---|---|---|---|
| **1. Repeatable growth with known unit economics** | One channel brings customers at a known CAC, and LTV and payback are known and defensible | **NOT PASSING (yet)** | _TO DECIDE (founder)_ |
| **2. A product that holds production load** | Load, service levels, alerts, restores and a drill, all evidenced | **NOT PASSING (evidence missing)** | _TO DECIDE (founder)_ |
| **3. Operations that run without the founder** | The routine runs on schedule and by written rules; you can name what you stopped doing | **PARTIAL / NOT PASSING (yet)** | _TO DECIDE (founder)_ |

**Overall proposal (not a decision):** Stay in Launch and fix what’s missing before Scale. Founder decides.

---

## Part 1 — Repeatable growth with known unit economics

**Question:** Is there one channel that brings customers at a known CAC, with LTV and payback known and defensible?

### Evidence for
- One channel chosen and logged (founder decision): outbound DMs to independent retail shop owners (`venture/docs/channel.md`, `venture/docs/decision-log.md` 2026-12-27).
- Experiment plans exist (3) with hypotheses/confirm-refute numbers: `venture/evidence/channel/experiment-01..03.md` (founder confirmed 2026-12-29).
- Outreach system drafted (not sent automatically): templates, max 2 follow-ups, approval gate, Git-safe tracker, cron batch-draft wiring (`venture/docs/outreach.md`, `venture/evidence/channel/tracker.csv`, `venture/product/src/outreach/batch.ts`).
- Experiment 01 ran (founder-reported, partial): 20 sent / 10 replies (50%) / 5 meaningful conversations (50% of replies) / >=1 demo interest; 0 pilots, 0 paying (`venture/evidence/channel/experiment-01.md`, `venture/docs/funnel.md`).
- CAC inputs partially known (exp-01): 3 hrs × PKR 3,560/hr = PKR 10,680; money spent PKR 0 (founder-confirmed). `venture/docs/funnel.md`.
- Unit-economics model exists with labels (measured/quoted/estimated/PENDING): `venture/docs/unit-economics.md`, `venture/docs/first-price.md`, `venture/product/docs/cost-report.md`.

### Evidence against / missing
- **Not repeatable:** funnel shows Call -> Pilot = 0/5, Pilot -> Paying = 0/0. No customers won (`venture/docs/funnel.md`).
- **CAC not computable:** customers won = 0 (PKR 10,680 / 0). No CAC per paying customer.
- **LTV/payback unknown:** no pilot month, no paying customer, no revenue, no retention/churn measured (`venture/docs/unit-economics.md`, `venture/docs/metrics.md` targets unmeasured).
- **Experiments 02–03 not run:** no comparison/consistency across 3 experiments.
- **Evidence quality:** exp-01 is founder-reported summary; raw per-contact logs/consent notes not attached in repo (partial evidence). No pilot commitment confirmed.
- **Price untested:** PKR 2,500/shop/month is a hypothesis (willingness to pay unproven; only market signals).

**Proposal:** NOT PASSING. A channel exists, but repeatability, CAC, LTV, and payback are not known/defensible yet.

---

## Part 2 — A product that holds production load

**Question:** Are load, service levels, alerts, restores and a drill all evidenced?

### Evidence for
- Product has tests and operational code paths (e.g. ops weekly brief/service-levels code, privacy/tenant/deletion tests exist in codebase). Step 35/ops artifacts referenced in docs (e.g. `venture/docs/operations/cadence.md` references `service-levels.md`).
- Security/privacy/tenant rules are documented in product CLAUDE and step artifacts (RLS, tenant key from sign-in, idempotency, no secrets in repo).

### Evidence against / missing
- **No load evidence found:** no load test report/results in `venture/docs/` or `venture/evidence/`.
- **No service-levels doc found:** `venture/docs/service-levels.md` not present (referenced by cadence but missing).
- **No alert evidence found:** no alert configuration/run evidence.
- **No restore evidence found:** no backup/restore runbook or restore result.
- **No drill evidence found:** no restore/incident drill record.
- **No staging/production deploy report found:** `venture/docs/staging-deploy-report.md` not present.
- Weekly brief cron/handler is wired in code but not deployed/configured with real adapters/sender (staging-only env-JSON path noted).

**Proposal:** NOT PASSING (evidence missing). The product has code/tests, but the required production-hold evidence (load, SLOs, alerts, restore, drill) is not present in the repo.

---

## Part 3 — Operations that run without the founder

**Question:** Does the routine run on schedule and by written rules, and can the founder name what they stopped doing?

### Evidence for
- Founder time audit completed and sorted (automate/delegate/founder-only) with challenges: `venture/docs/operations/founder-audit.md`.
- Written operating rules exist: `venture/docs/operations/cadence.md`, `venture/docs/operations/spec-template.md`, `venture/docs/operations/bug-triage.md` (cross-tenant leak = S1/top rule).
- Weekly metrics brief built in code (pure + runner, per-company reads, no customer names) with tests passing (3 files, 19 tests) and Monday cron wired in `wrangler.jsonc` / `deploy/auth-worker.ts` (staging-only adapter wiring noted): `venture/product/src/operations/weekly-brief.ts`, `brief-runner.ts`.
- Outreach batch drafting runs by rule/cron draft (no auto-send; founder approval required): `venture/product/src/outreach/batch.ts`, `venture/docs/outreach.md`.
- Founder can name candidates to stop doing manually (from audit): manual weekly number pull, routine batch drafting/status-count prep, routine triage first-sort (by rule) — once systems are actually running.

### Evidence against / missing
- **Not running end-to-end without founder yet:** weekly brief is not deployed with real per-company RLS usage source + real email sender; outreach cron draft also needs configured tracker input and still requires human send.
- **No “week without founder” evidence:** no record showing the routine actually ran for a week without manual intervention.
- **Some [CONFIRM/EDIT] audit rows remain:** the log was founder-confirmed as a draft but contains placeholders.
- **Delegation not in effect:** delegate roles/rules are written but no delegate/worker is actually handling them.

**Proposal:** PARTIAL / NOT PASSING (yet). Rules and code exist, but “runs without you” is not fully evidenced in production.

---

## Strongest case that I’m not ready for Scale

Ledger Desk is **not ready for Scale** because the Launch gate fails on evidence, not intent. There is no repeatable growth engine: only 1 of 3 experiments ran, it produced 0 pilots and 0 paying customers, CAC cannot be computed, and LTV/payback are unknown (no pilot month, no revenue). The product’s ability to hold production load is unproven — there are no load results, no SLOs/alerts, and no restore/drill evidence in the repo. Operations are only partially systematized: the brief and outreach draft are coded/tested, but not running end-to-end in production, and there is no evidence of a week where routine work ran without founder action. Scaling now would scale uncertainty (and support burden) before the channel, economics, reliability, and operating rhythm are real.

## What would change this

- Run experiments 02–03 with logged/consented evidence; get at least pilot commitments and one paying customer; compute CAC (cost+time/customers won) and measure LTV/payback from a real pilot month.
- Produce load/SLO/alert/restore/drill evidence (and deploy reports) for the product.
- Deploy/configure the weekly brief and outreach draft with real safe inputs; show one full week of routine operation by rule/schedule with founder only on approvals/decisions.

## Founder decision (required)

- **Decision:** _GO ON TO SCALE / STAY IN LAUNCH (founder to write)_
- **Why (evidence):** _founder to write_
- **Strongest argument against this decision:** _founder to write_
- **One thing I stopped doing myself:** _founder to write_
- **Date:** _founder to write_

## Defence 6 (to record)

Record Defence 6 (up to 5 minutes): the Launch exit test (all 3 parts) with evidence; your decision and the strongest argument against it; and one thing you stopped doing yourself. Put the link at the top of `step-42-the-founder-operating-system/NOTES.md`.
