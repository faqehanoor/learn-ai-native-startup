# Scale gate (Step 51)

**Date:** 2026-12-29 (drafted from repo evidence; founder decides).  
**Scope:** Step 51 capstone gate. No new product built. Evidence-only.

> Founder decides the final call. This draft proposes **NOT PASSING** on all three parts.

## Strongest case that the company is NOT yet ready to run without me

1. **I am still the operating system.** The internal worker/ops code exists, but there is no evidenced real “week away” where routine work ran without founder action (`venture/docs/operations/week-away.md` template; `venture/docs/launch-gate.md` says no week-without-founder evidence). If I stop, outreach, pilot coordination, deployment, review, and customer decisions stop.
2. **No real customer loop exists.** 0 paying customers, 0 revenue, 0 signed pilot/LOI/referral (`venture/docs/traction.md`, `venture/docs/idea-gate.md`, `venture/evidence/pilots/README.md`). Without a real pilot month, there is no proof the service delivers value, gets paid, or survives handoff.
3. **The trust-critical role is missing.** No committed qualified accountant reviewer is named (`venture/docs/founders.md`, `venture/docs/vertical-decision.md`, `venture/docs/first-price.md`). The product cannot honestly deliver “review-ready, professionally safe” closes without that human sign-off.
4. **Economics are guesses at the riskiest line.** Review time/rate (96% of modeled cost) is unmeasured; doubling review makes contribution negative (`venture/docs/first-price.md`, `venture/docs/unit-economics.md`, `venture/docs/finance/plan.md`). CAC/LTV/payback are unknown (`venture/docs/unit-economics.md`, `venture/docs/funnel.md`).
5. **Production readiness is not evidenced.** Launch gate reports missing load/SLO/alert/restore/drill evidence and no end-to-end production operating proof (`venture/docs/launch-gate.md`). A demoable/staging build is not the same as a company that runs safely.

## Part 1 — The company runs without the founder in the loop

**Passes when:** your own operations run on workers, and a real week away showed what stalled and was fixed (Steps 42 and 46).

| Evidence for | Evidence against |
|---|---|
| Internal worker role contract/dispatcher/escalation/queue built and tested (per scale/step notes) (`venture/docs/scale-gate.md` prior draft, `venture/docs/next-90-days.md`, `venture/product/src/internal/worker.ts` referenced by docs) | Real week away not happened; template only (`venture/docs/operations/week-away.md`, `venture/docs/launch-gate.md`) |
| Ops docs exist: audit/cadence/spec-template/bug-triage (`venture/docs/operations/founder-audit.md`, `venture/docs/operations/cadence.md`, `venture/docs/operations/spec-template.md`, `venture/docs/operations/bug-triage.md`) | No evidence a full routine ran for a week without founder intervention (`venture/docs/launch-gate.md`) |
| Weekly brief code/tests and outreach batch-draft code exist (per notes/docs) (`venture/docs/launch-gate.md`, `venture/docs/outreach.md`, `venture/product/src/operations/weekly-brief.ts` referenced) | Weekly brief/outreach not evidenced as deployed end-to-end with real inputs/senders; human approval still required (`venture/docs/launch-gate.md`, `venture/docs/outreach.md`) |
| Founder can name tasks to stop doing manually (audit) (`venture/docs/operations/founder-audit.md`, `venture/docs/launch-gate.md`) | Founder is still only operator; no delegate/worker actually handling routine in production (`venture/docs/founders.md`, `venture/docs/launch-gate.md`) |

**Proposed verdict:** **NOT PASSING** (pieces exist; operational proof does not).

## Part 2 — The moat holds

**Passes when:** the edge-case suite, the integration audit, and the moat narrative answer the copycat question with evidence (Step 45).

| Evidence for | Evidence against |
|---|---|
| Edge-case harness exists and refuses unapproved/unsourced/draft cases (per docs) (`venture/docs/edge-cases.md`, `venture/docs/scale-gate.md` prior draft) | No real expert case set from live customers; examples/synthetic limits noted (`venture/docs/edge-cases.md`, `venture/docs/scale-gate.md` prior draft) |
| 20 admitted KSoR rules / governed door / tenant wall design and tests exist (`venture/docs/three-questions.md`, `venture/docs/vertical-decision.md`, `venture/docs/traction.md`) | No measured accuracy advantage over a plain model in real production use; no customer data/years of judgment (`venture/docs/traction.md`, `venture/docs/idea-gate.md`) |
| Integration audit artifact exists (`venture/docs/integration-audit.md`) | No proven customer relationship/retention/switching evidence; 0 customers (`venture/docs/traction.md`) |
| Honest moat framing in memo: “design that could become a moat” (`venture/docs/story/memo.md`) | A competitor can copy stack/code; unproven workflow trust/reviewer network is not yet defensible (`venture/docs/story/memo.md`, `venture/docs/founders.md`) |

**Proposed verdict:** **NOT PASSING** (design-stage moat signals; no defensible market proof).

## Part 3 — It earns more than it costs, and keeps improving

**Passes when:** contribution, price, CAC, LTV and payback are known; the verified autonomy rate is rising and cost per job falling (Steps 36, 44, 49).

| Evidence for | Evidence against |
|---|---|
| Contribution/cost/financial-model code and docs exist (`venture/docs/unit-economics.md`, `venture/docs/first-price.md`, `venture/docs/finance/plan.md`, `venture/product/src/reports/contribution.ts` referenced) | 0 paying customers, 0 revenue, no signed pilot (`venture/docs/traction.md`, `venture/evidence/pilots/README.md`) |
| Price floor/break-even sensitivity modeled (`venture/docs/first-price.md`, `venture/docs/unit-economics.md`, `venture/docs/finance/plan.md`) | Price is hypothesis; willingness to pay unproven (`venture/docs/first-price.md`, `venture/docs/idea-gate.md`) |
| Learning/release/canary/budget machinery referenced as built/tests in prior notes (`venture/docs/scale-gate.md` prior draft, `venture/docs/decision-log.md` entries) | Verified autonomy rate never measured in a real close; no trend (`venture/docs/traction.md`, `venture/docs/metrics.md`) |
| Metrics targets defined (`venture/docs/metrics.md`) | CAC, LTV, payback unknown/PENDING; contribution margin depends on guessed review time/rate (`venture/docs/unit-economics.md`, `venture/docs/funnel.md`, `venture/docs/finance/plan.md`) |

**Proposed verdict:** **NOT PASSING** (models exist; real economics/improvement loop not measured).

## Overall decision (founder to make)

- **Proposed decision:** NOT READY FOR SCALE. Stay in Build/Launch validation; run one real permissioned pilot with a committed qualified reviewer and measured economics.
- **What would change this:**
  - Part 1: real week away completed + evidence of what stalled/fixed (`venture/docs/operations/week-away.md` to be filled with real evidence).
  - Part 2: real expert cases + measured quality/accuracy comparison + integration evidence on real use (`venture/docs/edge-cases.md`, `venture/docs/integration-audit.md`).
  - Part 3: 1+ signed pilot month, measured review time/rate, measured CAC/LTV/payback/autonomy trend (`venture/evidence/pilots/`, `venture/docs/unit-economics.md`, `venture/docs/metrics.md`).

**Founder decision:** _GO / NO-GO (write your decision here)_  
**Why (evidence):** _founder_  
**Strongest argument against:** _founder_  
**Date:** _founder_