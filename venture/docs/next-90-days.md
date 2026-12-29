# Next 90 days (from scale gate, moat, learning, financial plan)

**Date:** 2026-12-29 (draft for Step 51; founder decides and executes).  
**Inputs:** `venture/docs/scale-gate.md`, `venture/docs/edge-cases.md`, `venture/docs/growth-and-platform-risk.md`, `venture/docs/learning-rules.md`, `venture/docs/finance/plan.md`, `venture/docs/unit-economics.md`, `venture/docs/first-price.md`, `venture/docs/traction.md`, `venture/docs/launch-gate.md`.

## The three things that matter most (next 90 days)

### 1) Run 1 real permissioned pilot month (with a qualified reviewer) — prove delivery, not demos
**Why (evidence):** Scale gate fails on no real customer loop: 0 paying customers/revenue/signed pilot (`venture/docs/traction.md`, `venture/docs/scale-gate.md`). Idea/launch gates also show no customer action and no repeatable channel (`venture/docs/idea-gate.md`, `venture/docs/launch-gate.md`). No committed qualified accountant reviewer exists, but the model requires human review before delivery (`venture/docs/founders.md`, `venture/docs/first-price.md`, `venture/CLAUDE.md`).

**What to do (90 days):**
- Secure 1 shop owner sponsor + 1 qualified accountant reviewer (written scope; reviewer role recorded, no personal details in repo).
- Use the contract template and permissioned records only; run one month end-to-end (records → close package → reviewer check → owner approve/correct).
- Record anonymized pilot evidence and a per-pilot contribution statement.

**How I will know it worked:**
- Signed/approved pilot agreement + completed contract-of-success outcome recorded (`venture/docs/contract-of-success.md` template filled in private/redacted evidence; `venture/evidence/pilots/` has real anonymized records).
- One close completed with owner decision recorded (approved/corrections) and reviewer review evidence.
- A paid pilot or written commitment to pay PKR 2,500/shop/month is obtained (or explicitly refused, recorded as evidence). 

### 2) Measure the real economics (review time/rate first) — replace guesses
**Why (evidence):** Financial plan and unit economics are assumption-heavy. Review is 96% of modeled direct cost ($5.00 of $5.2075); doubling review makes contribution negative; CAC/LTV/payback are unknown (`venture/docs/first-price.md`, `venture/docs/unit-economics.md`, `venture/docs/finance/plan.md`). Scaling before this means scaling a possibly loss-making service.

**What to do (90 days):**
- Time real review minutes per close (and rework/corrections).
- Get one quoted accountant review rate (PKR/hour or per close).
- Record actual direct costs and amount collected (if paid pilot). Update the model inputs with measured/quoted labels.

**How I will know it worked:**
- A measured table exists: review minutes, reviewer rate, corrections/rework, AI/ops direct cost, amount collected, contribution per shop-month (all labeled measured/quoted/estimated).
- Break-even and price decision re-run from measured inputs (`venture/product/src/reports/financial-model.ts` / finance docs updated with evidence).
- Clear decision logged: keep PKR 2,500, change price, narrow scope, or pause.

### 3) Prove minimum operational readiness (no “fake scale”) — deploy + one real ops drill
**Why (evidence):** Scale/launch gates show missing production proof: no week-away, no load/SLO/alert/restore/drill evidence, no end-to-end deployed routine (`venture/docs/scale-gate.md`, `venture/docs/launch-gate.md`). Moat/learning are also not proven in real use (edge cases synthetic; no real learning report/loop evidence; Dream not authorized) (`venture/docs/edge-cases.md`, `venture/docs/growth-and-platform-risk.md`, `venture/docs/learning-rules.md`).

**What to do (90 days):**
- Deploy the minimum production path needed for the pilot (auth/tenant-safe), run cross-tenant checks in CI, and capture a staging/prod deploy report.
- Run one restore/incident drill and record result (`venture/product/docs/restore-drill.md` / incident drill docs as applicable).
- Do a 5-day “founder-light” operating test (not a vacation claim): routine brief/triage/outreach draft runs by rule; log what still needed founder.

**How I will know it worked:**
- Deploy + CI evidence recorded; tenant isolation suite passes in CI.
- One restore/drill record with pass/fail and fixes.
- A written “week-away/founder-light” log shows what stalled and what was fixed (`venture/docs/operations/week-away.md` filled with real evidence).

## Challenge: do NOT expand before ready (blocked until evidence)

| Temptation | Why it’s too early | Gate to unblock |
|---|---|---|
| Add new segments (clinics/restaurants/accounting firms) or more cities | No beachhead pilot or paying shop yet (`venture/docs/traction.md`, `venture/docs/scale-gate.md`) | 1 paying/reviewed pilot in beachhead + measured delivery |
| Build SSO/enterprise sandbox/multi-outlet features broadly | Enterprise polish before product-market proof; launch gate not passed (`venture/docs/launch-gate.md`) | Pilot demand + measured ops + production readiness |
| Raise money / hire / spend on ads | CAC/LTV/payback unknown; economics may be negative (`venture/docs/unit-economics.md`, `venture/docs/finance/plan.md`) | Measured review time/rate + pilot conversion evidence |
| Claim autonomy/learning/moat improvements | Edge cases synthetic, no real corrections loop, Dream not authorized (`venture/docs/edge-cases.md`, `venture/docs/learning-rules.md`, `venture/docs/growth-and-platform-risk.md`) | Real anonymized cases + measured before/after quality |
| Add features not requested by pilots | Violates scope/evidence rule (`venture/docs/scope.md`) | 3 unprompted requests or 1 blocking pilot need |

## Decision rule (founder)

If after 90 days there is **no** paid/written-commitment pilot **or** measured economics show negative contribution at a workable price/scope, do not expand. Narrow scope, change price/delivery model, or pause/pivot based on evidence (`venture/docs/idea-gate.md`, `venture/docs/finance/plan.md`).