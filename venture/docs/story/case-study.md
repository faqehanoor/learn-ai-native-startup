# Case study (DRAFT - not a real case study)

> **Status: DRAFT ONLY. No real client, no signed pilot, no paying customer, and no written client approval exist yet.**
> This becomes a case study only when a real client approves it in writing. Until then, nothing below may be presented as a client result.

**Evidence sources checked (per instruction):**
- `venture/evidence/pilots/` - templates only (`README.md`, `week-template.md`, `iteration-log-template.md`); **no real pilot records**.
- Contribution statements - **none found** in `venture/evidence/` or `venture/docs/` (step 49 produced a financial model, not per-client contribution statements).
- `venture/docs/contract-of-success.md` - **blank template only** (no sponsor, no dates, no signed result).

**Decision-log reality check:** `venture/docs/decision-log.md` (2026-12-23) records "no paid pilot yet; 0 pilots/LOIs/referrals" (also `venture/docs/idea-gate.md`, gate 3 not passed). This draft must not contradict that.

## 1) The client (role only; no name until written approval)

| Field | Value | Evidence / status |
|---|---|---|
| Client (role) | Independent retail owner-manager (prospective) | Role hypothesis: `venture/docs/vertical-decision.md` (beachhead/buyer) |
| Segment | Grocery shop, 1-2 outlets, 2-10 employees, Gulshan-e-Iqbal, Karachi (hypothesis) | `venture/docs/vertical-decision.md` |
| Name/company | **NOT RECORDED / NOT APPROVED** | No client approval; no real name may be added to repo (`venture/CLAUDE.md`) |
| Pilot dates / shops / months covered | **NONE** | No signed pilot (`venture/evidence/pilots/`, `venture/docs/contract-of-success.md`) |
| Written approval | **NONE** | Required before publishing any real case study |

**Claim flag:** There is no confirmed case-study client. Any "client" wording below is a prospective/draft placeholder, not evidence of a customer.

## 2) The client's problem (in their words/evidence)

**Problem (draft, evidence-linked):** Independent retail owner-managers need a review-ready monthly bookkeeping package (categorized transactions, matched receipts, supplier records, monthly summary, flagged discrepancies) so the month can be closed by the 5th working day with owner review/approval. Evidence: `venture/docs/problem.md`, `venture/docs/vertical-decision.md`, `venture/docs/solution-concept.md`.

**Evidence behind the problem (numbers linked):**

| Claim | Number | Evidence link | Support status |
|---|---:|---|---|
| Real interviews recorded (anonymized) | 11 interviews (INT-01-INT-11) | `venture/evidence/interviews/INT-01.md` ... `INT-11.md`; `venture/evidence/interviews/synthesis-1.md`, `synthesis-2.md` | Supported as interview records exist. **Flag:** some interview evidence was founder-reported/partially summarized; confirm each record's consent/debrief status before external use. |
| Owners described month-end bookkeeping effort | 11/11 described month-end effort (per decision-log summary) | `venture/docs/decision-log.md` (2026-12-23 OPEN row); interview syntheses | Partially supported (summary claim). **Flag:** raw per-interview measurement not independently audited here. |
| Owners reporting a monthly accountant/bookkeeping payment | 3 reported monthly payment (PKR 12,000; PKR 15,000; PKR 12,000) | `venture/docs/idea-gate.md`; `venture/docs/first-price.md`; INT-03/INT-05/INT-10 notes | Supported as reported figures. **Flag:** self-reported, small sample (3 of 11), not a market price study. |
| Measured hours spent on monthly close | **0 measured** | `venture/docs/idea-gate.md` ("no owner reported measured hours") | **Not supported.** Do not claim time saved in hours. |
| Willingness to pay PKR 2,500/month | **Unproven** | `venture/docs/first-price.md` (price hypothesis); `venture/docs/decision-log.md` | **Not supported.** |
| Paid pilot / LOI / referral | **0 / 0 / 0** | `venture/docs/idea-gate.md` gate 3; `venture/evidence/pilots/` (templates only) | Supported as absence of evidence. |

## 3) What we did (only what is evidenced)

| What we did | Evidence | Claim status |
|---|---|---|
| Defined one named body of work and beachhead (monthly bookkeeping package for 1-3 shop retail owner-managers) | `venture/docs/vertical-decision.md` | Supported (decision/draft). **Flag:** market validation is incomplete. |
| Ran problem/solution discovery artifacts (interviews, prototype sessions, solution concept) | `venture/evidence/interviews/`, `venture/evidence/prototype-sessions.md`, `venture/docs/solution-concept.md` | Supported as artifacts exist. **Flag:** no customer action/pilot resulted. |
| Built a product core for the close workflow (records, categorization/questions/review/approval flow) with automated tests | `venture/product/`; test run evidence: 71 files passed, 12 skipped; 601 tests passed, 49 skipped (local vitest run, 2026-12-29 review) | Supported for code/test state. **Flag:** not the same as a live customer outcome; integration tests skipped. |
| Built cost/finance model (assumption-labeled) | `venture/docs/first-price.md`; `venture/docs/finance/plan.md`; `venture/docs/finance/fleet-and-price.md`; `venture/product/src/reports/financial-model.ts` | Supported as model/docs exist. **Flag:** inputs are largely assumed/estimated, not measured from a real pilot. |
| Prepared contract-of-success template for a future pilot | `venture/docs/contract-of-success.md` | Supported (template only). **Flag:** no signed contract. |

**Claims to NOT make (unsupported):** "we closed a client's books", "we saved X hours", "customer paid", "month closed by 5th working day for a client", "errors reduced in production" - no pilot/client evidence exists.

## 4) The result, in numbers (evidence-linked; no invented outcomes)

> No real client outcome exists. The numbers below are **pre-pilot evidence/model numbers only**. They are not customer results.

| Measure | Before (client) | After (client) | Number available now (not a client outcome) | Evidence link | Support status |
|---|---|---|---|---|---|
| Pilot close signed by agreed date | N/A | N/A | No pilot | `venture/evidence/pilots/` | **Unsupported / not happened** |
| Questions to owner in month | N/A | N/A | No pilot case file | `venture/docs/contract-of-success.md` (template measure) | **Unsupported** |
| Corrections after reviewer check | N/A | N/A | No pilot usage rows | `venture/docs/contract-of-success.md`, `venture/docs/metrics.md` | **Unsupported** |
| Hours saved | N/A | N/A | No baseline measured | `venture/docs/idea-gate.md` | **Unsupported** |
| Rupees paid by client | N/A | N/A | PKR 0 paid pilot revenue evidenced | `venture/docs/decision-log.md` (no paid pilot) | Supported as "none evidenced" |
| Price hypothesis (not paid) | N/A | N/A | PKR 2,500/shop/month (hypothesis) | `venture/docs/first-price.md`, `venture/docs/vertical-decision.md` | **Hypothesis only** |
| Estimated direct cost / contribution (model) | N/A | N/A | Direct cost $5.2075/shop-month; contribution $3.7211 at PKR 2,500 (280 PKR/USD assumed) | `venture/docs/first-price.md`, `venture/docs/finance/plan.md` | **Estimated/assumed model output, not client result** |
| Break-even (model) | N/A | N/A | 14 shops (50 / 3.7211), rounded up | `venture/docs/finance/plan.md`, `venture/product/src/reports/financial-model.ts` | **Model calculation; depends on assumptions** |
| Market anchor quotes (not Ledger Desk customers) | N/A | N/A | PKR 12,000; PKR 15,000; PKR 12,000 monthly (reported) | `venture/docs/first-price.md`; INT-03/05/10 | Reported anchors; **not Ledger Desk revenue** |

## 5) In the client's words

**No client quote available.** No real client has approved a quote or case study.
- Do not fabricate a quote.
- If/when a real client approves, add an approved quote here with role + date and store redacted written approval in `venture/evidence/`.

## 6) What did not work, and what changed

| What did not work / gap | Evidence | What changed / next action |
|---|---|---|
| No paid pilot/LOI/referral yet (gate 3 not passed) | `venture/docs/idea-gate.md`, `venture/docs/decision-log.md` | Proceeded with accepted risk; next proof needed is a real buyer action/pilot. |
| Willingness to pay unproven; hours unmeasured | `venture/docs/first-price.md`, `venture/docs/idea-gate.md` | Keep price as hypothesis; measure hours/review time in next real pilot/interview. |
| Solution fit only partly passed (prototype not fully retested after v2) | `venture/docs/idea-gate.md` | Retest changed concept with real users before claiming fit. |
| "Contribution statements" requested for case study do not exist | `venture/evidence/` / `venture/docs/` review | Create per-pilot contribution statement only after a real pilot exists. |

## 7) Approval (required before this is real)

- **Client written approval:** NONE (required).
- **Send for approval:** cannot be sent yet because there is no real client/pilot. When a real pilot exists, send this draft (with real, evidenced numbers only) to the sponsor for written approval.
- **Where to save redacted approval (when it exists):** `venture/evidence/pilots/<role-or-id>-case-study-approval-redacted.md` (no real name/contact details). Keep signed original outside the public repo/private encrypted folder per `venture/docs/contract-of-success.md`.
- **Named until approved:** roles only.

## What makes this draft become a real case study (bar)

1. A real client/sponsor and a signed pilot agreement/contract of success.
2. Numbers from the product's own records (usage/case file/contribution statement), not memory.
3. Client's written approval of the words and numbers (redacted copy in `venture/evidence/`).
4. Includes what did not work.
5. No personal details and no customer data in the repo.
