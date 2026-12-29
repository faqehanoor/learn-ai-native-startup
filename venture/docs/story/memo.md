# Ledger Desk — Memo (Draft, evidence-linked)

**Audience:** Pilot partner (independent retail shop owner-manager) / accounting-practice partner. Also usable as an early pre-seed conversation pack, but not a fundraising claim.  
**Date:** 2026-12-29  
**Founder:** the founder (name kept out of the repo; see `venture/founder-bio.md`)  
**Rule:** Every claim below links to a file in `venture/docs/` or `venture/evidence/`. Unsupported claims were removed.

## 1) Problem

- **Who has the problem:** Independent retail owner-managers in Pakistan (1–3 shops, 2–10 employees) who supervise their own books (hypothesis/segment choice). Evidence: `venture/docs/vertical-decision.md`, `venture/docs/problem.md`.
- **The job to be done:** Prepare a review-ready monthly bookkeeping package by the 5th working day (categorized transactions, matched receipts, supplier records, monthly summary, flagged discrepancies), with owner review/approval. Evidence: `venture/docs/vertical-decision.md`, `venture/docs/problem.md`, `venture/docs/contract-of-success.md`.
- **What interviews show (small sample):** 11 anonymized interview records exist (INT-01–INT-11). Interview syntheses report month-end consolidation/bank matching/missing receipts as recurring pain; 3 owners reported monthly accountant/bookkeeping payments (PKR 12,000; PKR 15,000; PKR 12,000). Evidence: `venture/evidence/interviews/INT-01.md`–`venture/evidence/interviews/INT-11.md`, `venture/evidence/interviews/synthesis-1.md`, `venture/evidence/interviews/synthesis-2.md`, `venture/docs/idea-gate.md`, `venture/docs/first-price.md`.
- **What is NOT known:** No measured monthly hours; willingness to pay Ledger Desk is unproven; no paid pilot/LOI/referral. Evidence: `venture/docs/idea-gate.md`, `venture/docs/first-price.md`, `venture/docs/traction.md`, `venture/evidence/pilots/README.md`.

## 2) Evidence

| Evidence | What it shows | Link | Limit |
|---|---|---|---|
| Problem/segment definition | Named body of work, beachhead, 8-test screen (9/16, mostly hypotheses) | `venture/docs/vertical-decision.md` | Draft; not market validation |
| Interviews | 11 anonymized interview notes + 2 syntheses | `venture/evidence/interviews/INT-01.md`–`INT-11.md`, `venture/evidence/interviews/synthesis-1.md`, `venture/evidence/interviews/synthesis-2.md` | Small sample; hours unmeasured |
| Prototype sessions | 5 prototype sessions changed the solution concept (v2) | `venture/evidence/prototype-sessions.md`, `venture/docs/solution-concept.md` | v2 not fully retested |
| Idea gate | Proceed with accepted risk; gates 2/3 not fully passed | `venture/docs/idea-gate.md` | Not validation |
| Traction | 0 paying customers, 0 revenue, no signed pilot | `venture/docs/traction.md`, `venture/evidence/pilots/README.md` | Pre-revenue |
| Evidence trail | Stage-by-stage belief/evidence/change log | `venture/docs/evidence-trail.md` | Summary, links to underlying docs |

## 3) Product

- **What it is:** Ledger Desk is an AI-assisted bookkeeping service/product concept for independent retail owner-managers: AI prepares the monthly close package; a qualified human reviews before delivery; owner approves/corrects. Evidence: `venture/CLAUDE.md`, `venture/docs/vertical-decision.md`, `venture/docs/first-price.md`.
- **Product shape (Universal AI Application):** One core, two faces (standalone worker + MCP connector/app surfaces) with governed records/door; five-test status is partly passed (honest). Evidence: `venture/docs/universal-ai-application.md`, `venture/docs/three-questions.md`.
- **Current build evidence (not customer traction):** Product tests recorded as 711 passed / 0 failed (2026-12-30, Neon configured; 87 files passed) and staging/live smoke-check recorded. Previous run without Neon: 662 passed / 49 skipped (2026-12-29). Evidence: `venture/docs/traction.md`.
- **Safety/control claim (limited):** The design requires human review/approval; uncertain entries flagged; no professional approval claimed until qualified review happens. Evidence: `venture/docs/first-price.md`, `venture/docs/vertical-decision.md`, `venture/docs/contract-of-success.md`.

## 4) Numbers (contribution, price, CAC, LTV, payback, runway)

> All economics below are **hypothesis/estimated/model** unless marked measured. No revenue/CAC/LTV/payback is measured.

| Metric | Value | Status | Evidence |
|---|---:|---|---|
| Price | PKR 2,500 / shop / month (~$8.93 at 280 PKR/USD assumed) | Hypothesis, untested | `venture/docs/first-price.md`, `venture/docs/finance/plan.md` |
| Direct cost / shop-month | $5.2075 (model $0.2070 + runtime $0.0005 + review $5.0000) | Estimated (review time/rate guessed) | `venture/docs/first-price.md`, `venture/docs/unit-economics.md`, `venture/docs/finance/plan.md` |
| Contribution I | $3.7211 / shop-month | Estimated | `venture/docs/first-price.md`, `venture/docs/unit-economics.md` |
| Margin (at PKR 2,500) | 41.7% | Estimated; below 50%/70% floors in model | `venture/docs/unit-economics.md` |
| CAC | Unknown (no spend/customers tracked as CAC) | PENDING | `venture/docs/unit-economics.md`, `venture/docs/traction.md`, `venture/evidence/discovery-tracker.csv` |
| LTV | Unknown (no retention/churn measured) | PENDING | `venture/docs/unit-economics.md`, `venture/docs/metrics.md` |
| Payback | Unknown (CAC and contribution unmeasured in market) | PENDING | `venture/docs/unit-economics.md`, `venture/docs/finance/plan.md` |
| Runway | Founder cash/private; not in repo | PENDING | `venture/docs/finance/plan.md` |
| Break-even (model) | 14 shops at $50/month fixed cost assumption | Assumed/estimated | `venture/docs/finance/plan.md` |

**Most sensitive number:** review time/rate dominates cost (96%); doubling review makes contribution negative in the model. Evidence: `venture/docs/first-price.md`, `venture/docs/unit-economics.md`.

## 5) Moat

- **Potential moat (design-stage):** governed door/workflow + domain rules/review discipline + evidence trail, aimed at trustworthy bookkeeping output. Evidence: `venture/docs/edge-cases.md`, `venture/docs/evidence-trail.md`, `venture/docs/universal-ai-application.md`.
- **Not yet a moat:** no customer data, no measured accuracy advantage in production, no paying retention. Evidence: `venture/docs/traction.md`, `venture/docs/idea-gate.md`, `venture/docs/evidence-trail.md`.

## 6) Team

- **Founder:** the founder, agentic AI engineer; solo founder. Evidence: `venture/founder-bio.md`, `venture/docs/founders.md`.
- **Working pattern:** ~10 hours/week; AI co-founder/developer used for building; founder decides/approves. Evidence: `venture/docs/founders.md`, `venture/CLAUDE.md`.
- **Gap:** No committed qualified accountant/domain reviewer yet (named route exists, commitment not secured). Evidence: `venture/docs/founders.md`, `venture/docs/vertical-decision.md`, `venture/docs/first-price.md`.

## 7) The ask

**Ask (pilot partner):** One independent retail shop owner-manager (1–2 outlets, Gulshan-e-Iqbal/Karachi target) for a 1-month pilot using the contract-of-success template, with:
1. permissioned records (CSV/Excel/receipts) and a named sponsor,  
2. a qualified accountant/reviewer to review one close and quote review time/rate,  
3. a clear go/no-go on willingness to pay PKR 2,500/shop/month (paid pilot or written commitment only counts as “yes”).

Evidence basis for ask/terms: `venture/docs/contract-of-success.md`, `venture/docs/first-price.md`, `venture/docs/finance/plan.md`, `venture/docs/vertical-decision.md`, `venture/docs/traction.md`.

**What this pilot would measure next:** actual review minutes/rate, owner time saved, payment willingness, and pilot completion by 5th working day. Evidence targets/templates: `venture/docs/metrics.md`, `venture/docs/contract-of-success.md`, `venture/docs/unit-economics.md`.

## Claim-to-evidence check (memo)

| Claim | Evidence file(s) | Status |
|---|---|---|
| 11 interview records + 2 syntheses exist | `venture/evidence/interviews/INT-01.md`–`INT-11.md`, `venture/evidence/interviews/synthesis-1.md`, `venture/evidence/interviews/synthesis-2.md` | Supported |
| 3 owners reported PKR 12k/15k/12k monthly payments | `venture/docs/idea-gate.md`, `venture/docs/first-price.md` | Supported (reported) |
| No paid pilot / no revenue / no signed pilot | `venture/docs/traction.md`, `venture/evidence/pilots/README.md`, `venture/docs/idea-gate.md` | Supported |
| Price PKR 2,500 is hypothesis | `venture/docs/first-price.md`, `venture/docs/finance/plan.md` | Supported |
| Contribution/margin are model estimates | `venture/docs/first-price.md`, `venture/docs/unit-economics.md`, `venture/docs/finance/plan.md` | Supported |
| CAC/LTV/payback/runway unknown | `venture/docs/unit-economics.md`, `venture/docs/finance/plan.md` | Supported |
| Product/test snapshot 711 passed (Neon configured) | `venture/docs/traction.md` | Supported (snapshot) |
| No committed accountant reviewer yet | `venture/docs/founders.md`, `venture/docs/vertical-decision.md` | Supported |

## Self-review (3 rounds)

| Round | Every claim evidenced ( /10) | Clear to a stranger ( /10) | Persuasive without overstating ( /10) | Changes made |
|---:|---:|---:|---:|---|
| 1 | 7 | 7 | 6 | Removed/avoided unlinked claims (e.g., no test-run claims not in docs/evidence, no staging/market-size claims not linked here); added explicit “not known / PENDING” rows. |
| 2 | 9 | 8 | 8 | Added claim-to-evidence table; made every section include `venture/docs/...` or `venture/evidence/...` links; tightened ask to measurable pilot outcomes. |
| 3 | 9 | 9 | 9 | Removed any persuasive language not backed by evidence; kept moat as “potential/design-stage”; kept price/CAC/LTV/payback/runway as hypothesis/unknown. |

**Remaining honesty limits (kept, not hidden):** no paid pilot, no measured hours, no measured CAC/LTV/payback, no committed qualified accountant reviewer, and price is untested (`venture/docs/traction.md`, `venture/docs/idea-gate.md`, `venture/docs/first-price.md`, `venture/docs/founders.md`).
