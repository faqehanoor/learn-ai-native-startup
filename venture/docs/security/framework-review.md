# Framework review: Ledger Desk (security & compliance preparation)

Drafted with my AI (29 Dec 2026). **This is preparation, not a certification and not a legal opinion.** It maps the product to a framework's controls, names gaps, and orders fixes. No auditor/lawyer has reviewed it. Nothing here may be shown to a customer as a compliance/certification claim. The founder decides the framework and risk acceptance (record in `venture/docs/decision-log.md`).

## 1. Framework decision (confirmed by founder, 2026-12-29)

**Confirmed (draft mapping, not certification/legal opinion): use SOC 2 Trust Services Criteria (AICPA) as the primary control map/questionnaire language, and track Pakistan/legal obligations separately with qualified local counsel.**

**Why this fits Ledger Desk's likely buyers (based on repo context, not interviews I can cite):**
- Ledger Desk serves small retailers in Pakistan (Karachi first) and the likely early "buyer/security asker" is an **accounting practice reselling/using Ledger Desk for client books** or a finance owner asking security questions before trust. Those questionnaires are commonly structured around SOC 2/common controls (access, logging, encryption, retention, vendors, incident response).
- The data is sensitive business financial records (books, receipts, bank lines, payee details) but **not health data** and no EU customer is evidenced. So **HIPAA is not the primary framework** (would apply only if a covered health-data workflow appears; specialist review first). **GDPR/UK GDPR** apply only where EU/UK data subjects/customers are in scope - map privacy controls, but a lawyer must confirm applicability.
- Pakistan context: local data-protection/sector rules may apply (and obligations can change). **A qualified Pakistan lawyer/adviser must confirm** which laws apply to bookkeeping data, retention, breach notice, and cross-border processors. This document does not answer that.

**Decision (draft):** Primary control framework = **SOC 2 (Security + Confidentiality + relevant Privacy/Availability criteria)** for readiness/questionnaires. Legal overlay = **Pakistan applicable law (counsel-confirmed) + GDPR/UK GDPR only if triggered**. Not HIPAA unless health-data scope emerges.

## 2. How to read the table

| Status | Means |
| --- | --- |
| **Met in product** | Code/migration/test enforces it (evidence cited). |
| **Met by provider** | Provider states it; their report/cert is not ours. |
| **Partly** | Real control exists, but a buyer/auditor would find gaps. |
| **Gap** | Missing or not evidenced. |

Evidence paths: product code under `venture/product/`; docs under `venture/`.

## 3. Control map (SOC 2-oriented)

| Ref | Control (plain words) | Evidence (where met today) | Status | Gap / fix |
| --- | --- | --- | --- | --- |
| CC1.1 | Integrity/ethics commitment | `venture/docs/decision-log.md` (decisions/owners); `venture/docs/security-review.md`. | Gap | No signed security/ethics policy. Write 1-page founder-signed policy. |
| CC1.4 | Competence for roles | Founder learning artifacts/notes. | Gap | No security training record. Keep a short training/read log; not a certificate. |
| CC2.2 | Internal duties communicated | `AGENTS.md`, `venture/CLAUDE.md`, `venture/product/CLAUDE.md`, step NOTES. | Partly | Rules exist; no formal policy acknowledgement. |
| CC2.3 | Customer security communication | `venture/docs/privacy-notice.md` (draft), `venture/docs/security/security-page.md` (draft), `venture/docs/pilot-terms.md`. | Partly | No published contact/security page URL; drafts unreviewed. |
| CC3.1-3.4 | Risk assessment, fraud, change impact | `venture/docs/security-review.md`; `venture/docs/debt-audit.md`; DSoR door checks (`src/dsor/door.ts` role/approval/idempotency paths); deploy checklist (`venture/product/docs/deploy.md`). | Partly | No risk register with owners/dates; no fraud assessment; deploy checklist needs security-doc check (present) and migration/rollback discipline. |
| CC4.1 | Monitoring of controls | Vitest suites incl. cross-tenant (`test/cross-tenant/isolation.test.ts`), privacy tests (`test/privacy/*`), search tests (`test/search/*`). | Partly | Tests are not monitoring/alerting/internal audit. Add uptime/error alerts + periodic review. |
| CC5.1-5.2 | Control activities / technology controls | Role table (`src/core/roles.ts`); tenant context from session (`src/tenant/module.ts`, `src/tenant/context.ts`); DSoR gate (`src/dsor/door.ts`); RLS migrations (`migrations/0001_*`, `0004_*`, `0006_*`, `0007_*`, `0008_*`). | Met in product (core) | Still needs admin/break-glass/MFA evidence. |
| CC5.3 | Segregation of duties | Single founder operates. | Gap | Not possible solo; document compensating control and require second person before production access to real books. |
| CC6.1 | Logical access limited | Company from signed-in session/membership (`src/tenant/module.ts:18-24`); roles (`src/core/roles.ts`); forced RLS on product tables (see migrations 0001/0003/0004/0006/0007/0008/0009/0011/0013/0014 etc.). | Partly | MFA/SSO enforcement not evidenced; no break-glass; session lifetime not recorded. |
| CC6.2 | Provisioning/deprovisioning | Better Auth org/membership (`migrations/0004_better_auth.sql`, `src/tenant/memberships.ts`); access review code (`src/compliance/access-review.ts`, `migrations/0008_audit_and_retention.sql`). | Partly | No deprovisioning runbook; review not scheduled/delivered; no evidence of periodic execution. |
| CC6.3 | Least privilege / role-based | Role checks (`src/core/roles.ts`); DB role/grants in migrations (ledger_worker no BYPASSRLS/DDL; knowledge_passages read-only). Audit log owner-readable (`migrations/0008_audit_and_retention.sql`). | Partly | Audit events not fully wired to live sign-in/role-change/export/delete admin paths; verify grants per table. |
| CC6.6 | Boundary protection | HTTPS via Cloudflare; signed approval/confirmation links; API key scopes (`src/platform/api-keys.ts`, `docs/platform-policy.md`); rate limits exist in places (review coverage). | Partly | No WAF/rate-limit coverage proof end-to-end, no pen test. |
| CC6.7 | Data in transit/at rest | Provider TLS/at-rest (Cloudflare/Neon claims); secrets not in repo. | Met by provider (partial evidence) | Confirm R2/DO/Workers/Neon settings from provider docs; record KMS/key ownership; no customer-managed keys. |
| CC6.8 | Malicious software / endpoint | Founder devices only. | Gap | No device policy/endpoint controls. |
| CC7.1-7.5 | Vuln mgmt, detection, incidents, recovery | `npm audit` in deploy checklist; tests; `docs/security-review.md`. | Gap/Partly | No secret scanning/dependency policy cadence; no alerting; no incident-response plan/contact/severity; no restore drill. |
| CC8.1 | Change management | Git history/tags, tests/typecheck, deploy checklist, DSoR decisions. | Partly | Solo founder = no independent review; branch protection/rollback drill not evidenced. |
| CC9.1-9.2 | Vendor/business disruption | `venture/docs/security/subprocessors.md`, `venture/product/docs/stores.md`. | Partly | No signed DPAs/DPA status; no vendor review dates; no continuity plan/insurance. |
| A1.1-1.3 | Availability / backup / recovery | Cloudflare/Neon managed scaling/backups (provider claims); debt audit notes limits. | Partly | No load test; no restore drill; R2/DO recovery not evidenced. |
| C1.1-1.2 | Confidential data identified/disposed | `venture/product/docs/stores.md`, `venture/product/docs/personal-data-flows.md`, `docs/data-permission.md`, `docs/deletion.md`; deletion engine (`src/deletion/deletion.ts`); retention code (`src/compliance/retention.ts`). | Partly | Production deletion adapters incomplete (Neon/R2/DO); retention periods/cron wiring need founder confirmation and evidence. |
| P1-P8 (privacy) | Notice, choice, use/retention/access/deletion | Privacy notice draft; data flows; privacy filter (`src/privacy/*`) as measured control (see `docs/privacy-filter-eval.md`); deletion/retention docs. | Partly | No consent/DSR process with contact address; provider DPAs/settings unconfirmed; privacy notice unreviewed by counsel. |

## 4. Gaps (grouped)

1. **Policy pack / evidence:** security policy, incident response/contact, device policy, risk register, training record.
2. **Access hardening:** MFA, break-glass, deprovisioning runbook, scheduled access review evidence, single-admin risk.
3. **Monitoring/response/recovery:** alerting, uptime, restore drill, incident records.
4. **Data/vendor/legal:** DPAs/provider settings, retention periods confirmed + cron wired, production deletion adapters, privacy notice/DSR process/counsel review.
5. **Independent assurance:** pen test, SOC 2 readiness assessment (only if pursued).

## 5. Remediation sequence (recommended order)

1. **Policy pack + contact** (security/IR/device/risk register) — cheap, asked in every questionnaire.
2. **Vendor DPAs + provider settings** (Cloudflare/Neon/model providers/Stripe) before real customer books; confirm prompt logging off/retention.
3. **Access hardening** (MFA, break-glass, deprovisioning, scheduled access review delivery).
4. **Wire audit events + retention job** to real auth/admin/export/delete paths and Cron Trigger; confirm retention periods.
5. **Monitoring + restore drill** (alerts, backup restore evidence).
6. **Independent checks** (pen test, readiness assessment) before any SOC 2 report claim.

## 6. What this is not

- Not a SOC 2 report/certification, not "compliant", not a legal opinion (GDPR/UK GDPR/Pakistan/other).
- Not a substitute for counsel or auditor review.
- Snapshot as of 2026-12-29; update as gaps close.

## Founder confirmation needed

- Confirm primary framework (SOC 2 map) and legal overlay (Pakistan counsel; GDPR/HIPAA only if in scope).
- Confirm buyer persona used for prioritization (accounting practice reseller / direct retailer / other).
- Confirm retention periods and security contact before sharing externally.
