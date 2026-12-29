# Data room index (draft)

Written 2026-12-29 (updated). This is an index of documents an investor or enterprise buyer would ask for, where each lives, and who may see it.

**Rule:** sensitive originals stay outside this public repo. No customer data, no real personal details, no keys/secrets, no signed originals with personal identifiers in Git.

## Access levels used

- **Public (repo):** safe to keep in the public fork (no secrets/personal/customer data).
- **Redacted only:** only redacted copy may be in repo; original stays outside.
- **Private (founder only):** stored outside repo (private encrypted folder / private drive).
- **NDA / buyer diligence only:** shared only after NDA/need-to-know and with founder approval.
- **Never in Git:** secrets, raw customer data, production DB exports, signed originals containing personal details.

## Index

| Document | Where it lives (repo path or location) | Status (2026-12-29) | Who may see it |
|---|---|---|---|
| Idea gate | `venture/docs/idea-gate.md` | Exists; proceed with accepted risk (gate 2/3 limits noted) | Public (repo) |
| PMF verdict | `venture/docs/pmf-verdict.md` | Exists/template-level; no real PMF verdict data | Public (repo) |
| Launch gate | `venture/docs/launch-gate.md` | Exists (check contents before sharing as proof) | Public (repo) |
| Scale gate | `venture/docs/scale-gate.md` | Exists | Public (repo) |
| Metrics & definitions | `venture/docs/metrics.md` | Exists; targets confirmed as proposed/planned (not measured outcomes) | Public (repo) |
| Funnel / CAC tracking | `venture/docs/funnel.md`, `venture/docs/gtm/pipeline-report.md` | Exists; no measured CAC | Public (repo) |
| Unit economics | `venture/docs/unit-economics.md` | Exists; estimated/PENDING | Public (repo) |
| Contribution code | `venture/product/src/reports/contribution.ts` (+ tests in `venture/product/test/reports/`) | Exists | Public (repo) |
| Financial model (doc) | `venture/docs/finance/plan.md`, `venture/docs/finance/fleet-and-price.md`, `venture/docs/finance/raising.md`, `venture/docs/finance/reference-worker.md` | Exists; assumptions labeled | Public (repo) |
| Financial model (code) | `venture/product/src/reports/financial-model.ts` | Exists; tested (per step 49 notes) | Public (repo) |
| Cap table / raising assumptions | `venture/docs/finance/raising.md` | Exists; assumed numbers, no real term sheet | Public (repo) |
| Security page | `venture/docs/security/security-page.md` | Exists | Public (repo) |
| Security review / product security docs | `venture/docs/security-review.md`, `venture/product/docs/` | Exists (review prep; not an audit/certification) | Public (repo) |
| Tenant isolation evidence | `venture/product/test/cross-tenant/` (and related tests) | Exists; test suite passes locally (integration subsets skipped without env) | Public (repo) |
| Pilot agreement / contract of success | `venture/docs/pilot-terms.md`, `venture/docs/contract-of-success.md` | Draft templates, unsigned | Public templates; **signed originals private/NDA only** |
| Case study | `venture/docs/story/case-study.md` | Draft only; no real client approved | Public (repo) until real client approval exists; then redacted approval evidence required |
| Case-study written approval (redacted) | `venture/evidence/pilots/<role-or-id>-case-study-approval-redacted.md` (when available) | Not available | Redacted only (if client approves) |
| Investor/partner memo | `venture/docs/story/memo.md` | Draft, evidence-linked | Public (repo) |
| Traction summary | `venture/docs/traction.md` | Exists (0 paying customers, 0 revenue) | Public (repo) |
| Interview evidence (anonymized) | `venture/evidence/interviews/` (INT-01–INT-11, syntheses) | Exists | Public (repo) if anonymized/consent-safe |
| Raw interview notes / consent records | Founder private encrypted folder (outside repo) | Outside repo | Private / NDA only on request |
| Discovery tracker | `venture/evidence/discovery-tracker.csv` | Exists (IDs/roles/segments/status only) | Public (repo) |
| Channel experiments | `venture/docs/channel.md`, `venture/evidence/channel/` | Exists; founder-reported/mock-labeled where noted | Public (repo) |
| Accountant review evidence | `venture/evidence/accountant-review-draft.md`, `venture/toolkit/tiny-worker/golden/README.md` (and related notes) | Exists in parts; reviewer identity not recorded in repo | Public transcription/draft only; original message private |
| Customer data / production database | Neon / production systems (outside repo) | N/A for public repo | **Never in Git**; access by role/need only |
| Keys/secrets/env | `.env` (git-ignored), Cloudflare/Neon secret stores | Outside repo | **Never in Git** |
| Financial/tax/legal originals (if any) | Founder private folder / accountant / legal adviser | Outside repo | Private / NDA only |

## Not ready / missing for serious diligence

- No signed pilot, no signed contract of success, no paying customer, no revenue.
- No audited financial statements.
- No production-usage CAC/LTV/payback measurement.
- No committed qualified accountant reviewer named in public repo.
- Security materials are preparation/review, **not** audit or certification.

## Maintenance rule

When a document is added, update this index with: exact path, status, and access level. Do not list a missing document as “done.” Do not copy sensitive originals into the repo.