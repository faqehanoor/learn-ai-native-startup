# Moat

**Drafted:** 2026-12-29 (from repo evidence only). **Founder self-scores provided: 3/3 for all five moats (claimed).** This draft challenges those scores against evidence.

## Sources (evidence)
- Edge cases: `venture/product/test/edge-cases/cases.ts` (20 founder-confirmed draft cases, synthetic; 21/21 structural tests pass; no worker-vs-plain-model run, no accountant sign-off).
- `venture/docs/integration-audit.md` (0 pilots/paying; no customer-built integrations).
- `venture/docs/growth-and-platform-risk.md` (no loops/network effect evidenced; no cut-off rehearsal; no revenue).
- `venture/docs/learning-report.md` — **MISSING** (no verified autonomy/cost-before-after evidence).
- `venture/docs/unit-economics.md` (no pilot month; price/costs estimated/PENDING; contribution model only).

## Five-moat scorecard (0 = none, 3 = strong with evidence)

| Moat | Founder score (claimed) | Evidence-supported score (draft) | Evidence | Challenge |
|---|---:|---:|---|---|
| **Niche** (one problem solved better than a general assistant) | 3 | **1** | 20 edge-case drafts exist (bookkeeping close edge cases) and 11 interviews show month-end pain. But cases are founder-confirmed drafts (not accountant-signed), no worker-vs-plain-model comparison run, no real customer used the product. | A score of 3 needs proven outperformance on real/hard cases. Today we have plausible cases, not demonstrated niche superiority. |
| **Data** (records/corrections a rival can’t copy, learned with permission) | 3 | **0** | No pilots, no paying customers, no real corrections/experience data, no learning-report. `growth-and-platform-risk.md`: 0 measured. | Score 3 is unsupported. There is no proprietary learning data yet. Any future learning must be per-company and permissioned (no cross-tenant pooling). |
| **Workflow** (what customers built around you) | 3 | **0** | `integration-audit.md`: nothing built on us; no pilots. Webhook code exists, but no customer uses it. | Score 3 is unsupported. Workflow lock-in requires real customer workflows/integrations; none exist. |
| **Distribution** (customer relationships/channels you own) | 3 | **0** | Outbound exp-01: 0 pilots/paying; no owned customer base; no directory/live channel evidence. Contact details outside repo but no converted customers. | Score 3 is unsupported. No owned repeatable distribution or customer relationships evidenced. |
| **Choice of model** (edge-case suite passes on a second model) | 3 | **0** | No edge-case run on primary worker vs plain model; no second-model run recorded. `learning-report.md` missing. | Score 3 is unsupported. Portability is untested. |

**Weakest moats (evidence):** Data, Workflow, Distribution, Choice of model (all 0). **One action + date:** Run 1 real pilot (with consent) and capture correction/usage data + run edge-case suite on 2 models; score again by **2027-01-31** (founder to confirm).

## Feature test
**If OpenAI, Anthropic, or Google shipped “AI bookkeeping” as a generic feature next month, what would customers still need us for?**
- Today (evidence): **very little proven.** We have no pilot customers, no trusted workflow, no proprietary data, and no signed accountant-reviewed edge-case advantage.
- Potential (hypothesis, unproven): a review-ready monthly close workflow for this specific segment, with local process knowledge, accountant review/approval flow, tenant-safe handling of records, and integrations into the owner/accountant routine. This becomes real only after pilots, signed domain rules, and measured outcomes.

## If a well-funded rival copied the product today, would our users stay?

**Answer (evidence-based): No — we have no users to stay.**

### Evidence for “maybe later”
- Real problem signal: 11 interviews show month-end bookkeeping pain (limited evidence).
- Domain-specific edge-case framing exists (20 draft cases) and a narrow beachhead is defined.
- Architecture intent supports trust/tenant isolation and a monthly-close workflow.

### Evidence against
- 0 pilots, 0 paying customers, 0 referrals (`funnel.md`).
- No repeatable channel/CAC/LTV/payback (`funnel.md`, `unit-economics.md`).
- No proprietary data/corrections/learning report.
- No customer-built workflows/integrations in use (`integration-audit.md`).
- No model-portability proof; no cut-off rehearsal.
- Edge cases not expert-signed; no plain-model/worker comparison.

## The rival’s plan (how I’d beat Ledger Desk in 6 months)

“I’m a funded rival. I copy the visible product (upload records, categorize, monthly summary, chat). I target the same shop owners with ads and a free trial, bundle a human bookkeeper marketplace, integrate with common accounting tools, and undercut price. I win by offering immediate trust (known brand/accountants), faster onboarding, and polished support. Ledger Desk loses because it has no customer base, no proven outcomes, no data moat, and no distribution.”

**What it would cost the rival:** moderate product build (weeks–months) + marketing spend + support/bookkeeper ops; the hard part is trust and distribution, not copying the UI.

**What that plan can’t touch (if Ledger Desk earns it):** real per-customer correction history (permissioned), accountant-approved edge cases/workflow tuned to this beachhead, and embedded approval/audit routines once customers rely on them. **Today, none of these are earned yet.**

## Founder answer (TO CONFIRM / rewrite)

I do not yet have evidence that users would stay, because I have no paying/pilot users. My next moat-building moves are: run pilots, get accountant-signed edge cases, capture permissioned correction data, and prove one repeatable channel.

## Pivot triggers (measures + thresholds — founder sets)

| Trigger | Measure | Threshold (founder to set/confirm) | Today | Decision |
|---|---|---|---|---|
| Channel repeatability | contact→pilot→paying conversion + CAC | CAC known and below contribution/LTV over >=3 experiments | 0 pilots/paying; CAC not computable | Do not scale |
| Adapter/platform dependency | % revenue dependent on one platform/incumbent | _TBD_ | 0 revenue | N/A |
| Direct-channel viability | direct CAC vs marketplace CAC | _TBD_ | no direct/mktplace CAC | N/A |
| Moat evidence | edge cases signed + worker beats plain model + 2nd-model pass | _TBD_ | draft cases only | Not met |
| Pivot at all? | — | — | — | **Stay expert-in-the-middle/native-first for MVP until evidence** (founder to confirm) |