# Security questionnaire answers

Drafted with my AI (29 Dec 2026), answered from this repository. **Preparation, not a certification.** Every answer points at evidence or is marked **GAP**. Nothing here has been reviewed by an auditor or a lawyer, and no answer claims a certificate we do not hold.

**Yes/Partly/No/GAP** = control state in repo/product, not auditor verification.

## Company and compliance

**Q1. Are you certified (SOC 2, ISO 27001, or another)?**
No - **GAP.** No audit report/certificate. SOC 2 preparation map: `venture/docs/security/framework-review.md` (founder-confirmed framework map 2026-12-29).

**Q2. Do you have a written security policy?**
No - **GAP.** Rules exist (`AGENTS.md`, `venture/CLAUDE.md`, `venture/product/CLAUDE.md`) but not a signed security policy.

**Q3. Do you have an incident-response plan?**
No - **GAP.** `venture/docs/security-review.md` is a threat model, not an IR plan/contact/severity scheme.

**Q4. When was your last penetration test?**
Never - **GAP.** No pen test. Promptfoo red-team config exists (`venture/product/evals/redteam/promptfooconfig.yaml`) but not run/not a pen test.

**Q5. Do you carry cyber insurance?**
No - **GAP.**

**Q6. Which data-protection laws apply to you?**
To be determined by qualified counsel - **GAP.** Founder confirmed SOC 2 control-map + Pakistan-law counsel overlay; GDPR/UK GDPR only if triggered; HIPAA not in scope unless health-data workflow appears (`framework-review.md`, `decision-log.md`).

**Q7. Are you HIPAA compliant?**
Not applicable today / no - **GAP if scope changes.** No health-data workflow; no HIPAA certification claimed.

## Data handling

**Q8. What customer data do you process?**
Books/transactions/entries/accounts/periods, receipts/documents, messages, case records, approvals, usage rows, audit log, placeholder mappings, search passages. Evidence: `venture/docs/data-permission.md`, `venture/product/docs/stores.md`, `venture/docs/privacy-notice.md`.

**Q9. Where is customer data stored?**
Neon Postgres (structured records), Cloudflare R2 (receipts), Cloudflare DO/Workflows/Queues/runtime state. Evidence: `venture/product/docs/stores.md`, `venture/product/docs/architecture.md`.

**Q10. Is data encrypted in transit?**
Yes (provider HTTPS/TLS). Evidence: Cloudflare-hosted Worker/MCP; provider claims. **GAP:** end-to-end settings not independently verified.

**Q11. Is data encrypted at rest?**
By providers, not by us. Neon states AES-256 at rest/TLS 1.2+ in transit (provider claim). **GAP:** confirm/record R2/DO/Workers settings; no own keys.

**Q12. Do you train AI models on customer data?**
No (policy/intent). We do not train/fine-tune. **GAP:** provider no-train/retention settings and DPAs not fully confirmed (`subprocessors.md`, `product/docs/platform-policy.md`).

**Q13. Which AI/model providers see customer data?**
Google Gemini used by worker today; OpenRouter/Anthropic in evals (not intended for customer data). Full list: `venture/docs/security/subprocessors.md`. **GAP:** no DPAs signed.

**Q14. Do you send personal data to models?**
Only what a job needs, subject to privacy controls. Step 31 privacy filter is a **measured control, not anonymization**; runs on our own infrastructure (not a subprocessor; container host is). Measured (100 synthetic made-up cases, balanced 0.5, 2026-12-29, `venture/product/docs/privacy-filter-eval.md`): rules+model merged recall 100% for email/phone/account_number/secret (40/40 each / 20/20), 74.0% for private_person (26 misses: 20 initials, 4 Urdu, 2 Latin) with 22 false person marks; 48 false marks total in merged run. Limits: can miss names/initials/scripts/formats and over-mark business/date text; model-only missed all secrets. Fail-closed for mask/mask-and-restore/refuse flows. Evidence: `product/src/privacy/*`, `product/test/privacy/*`.

**Q15. How is one customer's data kept apart from another's?**
Tenant key + forced RLS; company from sign-in/session, never input. Evidence: `product/src/tenant/module.ts`, `product/migrations/0001_tenant_and_rows.sql`, `0003_usage.sql`, `0004_door_records.sql`, `0006_privacy_placeholders.sql`, `0007_search_pgvector.sql`, `product/test/cross-tenant/isolation.test.ts`.

**Q16. Do you have a data-retention policy?**
Partly. Code exists (`product/src/compliance/retention.ts`, migration `0008_audit_and_retention.sql`, tests). **GAP:** periods still proposals until founder confirms; cron wiring/deploy not evidenced.

**Q17. Can data be deleted on request?**
Partly. Deletion engine/scripts/docs exist (`product/src/deletion/deletion.ts`, `product/scripts/delete-company*.ts`, `product/docs/deletion.md`). **GAP:** production adapters incomplete (Neon/R2/DO); no published contact/request procedure.

**Q18. Where is your data hosted (data residency)?**
Neon AWS `ap-southeast-1` (Singapore, founder decision). Cloudflare global; localization not configured. **GAP:** confirm regions/settings.

**Q19. Do you log customer content?**
No by design. Logs intended to carry company/tool/correlation id only; AI Gateway prompt logging should be off. Evidence: `product/docs/stores.md`, `product/docs/personal-data-flows.md`. **GAP:** verify deployed settings.

**Q20. What are your backup and recovery arrangements?**
Provider backups (Neon claim). **GAP:** no restore drill; R2/DO/Workflow recovery not tested.

## Access control

**Q21. How do users sign in?**
Better Auth org plugin (`product/migrations/0004_better_auth.sql`); tenant context from session (`product/src/tenant/module.ts`). **GAP:** deployed sign-in path not independently verified here.

**Q22. Is multi-factor authentication enforced?**
No evidence - **GAP.**

**Q23. Do you have role-based access control?**
Yes. Roles owner/reviewer/viewer (`product/src/core/roles.ts`) checked in code/door/tools.

**Q24. Is access least-privilege?**
Partly. DB role/grants limited; no BYPASSRLS/DDL for worker role (migrations). **GAP:** break-glass/admin access procedure not documented.

**Q25. Do you review who has access, regularly?**
Control exists (`product/src/compliance/access-review.ts`, test). **GAP:** not scheduled/delivered; no review history.

**Q26. Do you have an audit log of administrative and data actions?**
Built (`product/src/compliance/audit.ts`, migration 0008, tests), append-only, owner-only read, DSoR approval points to door evidence. **GAP:** live sign-in/role-change/export/delete admin paths not fully wired.

**Q27. What happens to access when someone leaves?**
Membership removal refuses next request (role re-read). **GAP:** no deprovisioning runbook.

**Q28. Do you run background checks on staff?**
No - **GAP** (solo founder).

## Application security

**Q29. Do you validate input?**
Yes. Zod schemas at boundaries. Evidence: `product/CLAUDE.md`, `product/src/dsor/door.ts`.

**Q30. Do you protect against prompt injection?**
Partly. Tool results treated as data; authority/company not from model; DSoR/KSoR controls. **GAP:** red-team not run.

**Q31. Can the AI take actions without a person?**
Within role/tool controls only; governed writes go through door; approvals/irreversible actions require appropriate checks. Evidence: `product/src/dsor/door.ts`, `product/docs/platform-policy.md`.

**Q32. Do you have a secure development lifecycle?**
Partly. TypeScript strict, tests/typecheck, small commits. **GAP:** single reviewer.

**Q33. How do you manage vulnerabilities and dependencies?**
`npm audit` in deploy checklist (`product/docs/deploy.md`). **GAP:** no formal dependency/scan cadence.

**Q34. Is there a code review before release?**
Founder only - **GAP.**

## Availability and resilience

**Q35. Do you offer an SLA?**
No - **GAP/none** (pilot terms draft).

**Q36. Do you monitor uptime and errors?**
No external monitoring/alerting - **GAP.**

**Q37. Do you have a disaster-recovery plan?**
No tested plan - **GAP.**

**Q38. How do you test changes before production?**
Deploy checklist requires typecheck/tests/staging before production (`product/docs/deploy.md`). **GAP:** current version staging/prod evidence limited.

## Vendors and third parties

**Q39. Who are your subprocessors?**
See `venture/docs/security/subprocessors.md` (Cloudflare, Neon, Google, OpenRouter/Anthropic eval, Meta WhatsApp, Stripe planned; OpenAI not a subprocessor because filter runs on our infra).

**Q40. Have you signed DPAs with them?**
No - **GAP.**

**Q41. Do you review vendors for security?**
No formal review - **GAP** (inventory started).

## Privacy

**Q42. Do you have a privacy notice?**
Draft (`venture/docs/privacy-notice.md`) - **GAP** (not counsel-reviewed).

**Q43. How does a person exercise their access or deletion rights?**
Deletion path exists but no published contact/procedure - **GAP**.

**Q44. Do you have a lawful basis and consent for processing?**
**GAP** - counsel decision needed; data-permission draft exists (`venture/docs/data-permission.md`).

**Q45. Do you collect sensitive personal data?**
May process personal data in messages/receipts/books (names/phones/account numbers). No intended health/biometric/gov ID collection. Privacy filter is measured control (Q14).

## Payments and customer rights

**Q46. Do you handle card data?**
No. Stripe planned to handle payment details. **GAP** until implemented.

**Q47. Do customers have audit rights?**
No written audit right - **GAP**.

**Q48. Are you insured?**
No - **GAP.**

## Summary

Real controls exist in code (tenant isolation/forced RLS, roles, DSoR, privacy filter as measured control, deletion/retention/audit/access-review components, tests). Major gaps remain in policy, vendor DPAs/settings, monitoring/IR/recovery, wiring/scheduling, and independent assurance. See `venture/docs/security/framework-review.md` section 5.
