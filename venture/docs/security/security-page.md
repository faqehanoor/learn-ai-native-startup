# Security at Ledger Desk

Draft with my AI (29 Dec 2026), for customers. Plain words. **Ledger Desk is not certified today**: we hold no SOC 2 report, no ISO certificate and no other security certification. This is preparation, not a certification or a legal opinion. What follows is what we have built and tested, and what we have not. Where something is not done yet, it says so.

We are Ledger Desk (working name). We keep and close the books for small retailers, so we hold sensitive business records. This page says how we keep them apart, who can see them, how long we keep them, and how to report a problem.

## How your data is kept apart

Every record is stored under your company's own tenant key, and the database is configured to refuse rows that do not match the company of the signed-in person - even if the application asked for them by mistake. The company always comes from your sign-in, never from a message, a document or the AI model. This is tested with two made-up companies trying to reach each other's records in every store (`venture/product/test/cross-tenant/isolation.test.ts`).

What this does not mean: it is one layer of many, not a guarantee that nothing can ever go wrong. We also keep DSoR door records (governed actions) and an append-only audit log for sign-ins, role changes, approvals (pointing to the door record), exports, deletions and administrator actions.

## Who can see your data

- **Your own people**, by role: owner, reviewer or viewer. A viewer can read books; a reviewer can also approve a close; an owner can also post, change settings and read the audit log.
- **The reviewer you name** for work they review.
- **Our team**, only when needed to run the service.
- **Model providers**, when the AI worker reads/writes with a model (see [subprocessors](subprocessors.md)).

Only your company's owner can read your company's audit log. A viewer or reviewer cannot (evidence: `src/compliance/audit.ts`, `test/compliance/audit.test.ts`).

## AI and your data

Our AI worker uses model providers (today Google's Gemini through our routing/adapter decisions). We send only what the job needs. We do not use your data to train models and we ask providers not to train on it. Prompt logging at our AI gateway is intended to be off at deploy. **Gap:** provider data-use/retention settings and DPAs are not fully confirmed/signed (`docs/security/subprocessors.md`, `product/docs/platform-policy.md`).

## Privacy filter (measured control, not anonymization)

Before text goes to a model/log/index flow that requires masking, a privacy filter marks personal data. It is a **measured control, not anonymization**, and it comes with no guarantee.

- It runs on **our own infrastructure** (local/Worker-side service; containerized for deploy). Because we run it ourselves, the filter is **not a subprocessor**. The **container/hosting infrastructure provider** that runs it (Cloudflare, when deployed as a Container) **is** a subprocessor.
- Measurement (synthetic 100-case corpus, balanced threshold 0.5, 29 Dec 2026, `venture/product/docs/privacy-filter-eval.md`): fixed-format rules + OpenAI Privacy Filter model (merged) found **100% recall** for `private_email`, `private_phone`, `account_number`, and `secret` (40/40, 40/40, 40/40, 20/20). `private_person` recall was **74.0%** (74/100 true positives, 22 false marks, precision 77.1%).
- Limits (from eval/model card): missed 20/20 initials and 6 other person names (Urdu/Latin) in that corpus; 48 false marks in merged run (including business names/"Bill" marked as person and "October" marked as date); model-only missed all secrets and many phone/account values, so rules are required. Primarily English; may miss uncommon/regional names, initials, other scripts/languages and new formats. It can over-mark business/high-entropy strings.
- Controls around it: fail-closed when filter is unavailable for mask/mask-and-restore/refuse flows (`src/privacy/flows.ts`, `test/privacy/container.test.ts`, `test/privacy/canaries.test.ts`); canary tests prove planted values do not reach masked/refused model/log/trace paths; tenant-scoped placeholder mapping in Neon/RLS with retention/deletion. Still not anonymization.

## Encryption

- **In transit:** HTTPS/TLS for connections (provider-managed).
- **At rest:** we rely on provider encryption (Neon states AES-256 at rest and TLS 1.2+ in transit; Cloudflare states its own controls). We hold no encryption keys of our own. **Gap:** confirm/record exact R2/DO/Workers/Neon settings.

## Audit and access reviews

- Every action through the governed door is recorded (decision, intent, evidence, approval).
- The audit log adds sign-ins, role changes, approvals (pointing at the door's record), exports, deletions and administrator actions, with who, which company, what and when. It is append-only (no update/delete path; DB denies). Evidence: `src/compliance/audit.ts`, `migrations/0008_audit_and_retention.sql`, `test/compliance/audit.test.ts`.
- Each month, the owner receives the list of who is in the company and in which role, to confirm or remove. The review never contains another company's members. Evidence: `src/compliance/access-review.ts`, `test/compliance/access-review.test.ts`.
- **Gaps:** live sign-in/role-change/export/delete admin paths are not fully wired to emit audit events; monthly review is not scheduled/delivered yet.

## How long we keep it

These are **proposals until founder confirms** (law/counsel may require different periods):

| Data | Proposed period | Why |
| --- | --- | --- |
| Books, entries, door records, approvals | Contract + 7 years | bookkeeping/tax evidence; confirm with counsel/accountant |
| Receipts | With the books | evidence |
| Audit log | 7 years with books | action trail |
| Conversations/drafts | 30 days after job | support/disputes |
| Usage rows (no content) | 12 months, then aggregated | measurement |
| Placeholder mappings (personal data) | 30 days (or until job/conversation complete, sooner) | restore window only |

Retention job exists (`src/compliance/retention.ts`, `test/compliance/retention.test.ts`) and skips classes still marked proposal. **Gap:** periods not founder-confirmed for production; cron not wired.

## Deleting your data

Write to us and ask. We confirm who is asking, run deletion against stores we control, verify, and send the record: what was deleted, what was verified, and what must be kept and why (see `venture/product/docs/deletion.md`). Append-only records are erased by marker/erasure record (not rewritten history). Data required by law/contract may be retained with personal content erased. **Gaps:** production deletion adapters incomplete (Neon/R2/DO); no published contact address.

## What we do not claim

- Not certified: no SOC 2/ISO 27001/other certificate or audit report.
- Not "certification-ready".
- No SLA yet.
- Not a substitute for your accountant or legal advice.
- The privacy filter is not anonymization and has no guarantee.

## Report a security problem

Contact: **to be filled in before the pilot** (one address, and who answers it). Until then, report it to the person who onboarded you. No bug bounty. Do not test against real customer data; give reasonable time to fix before disclosure.

## Read more

- [Subprocessors](subprocessors.md)
- [Questionnaire answers](questionnaire.md)
- [Framework review](framework-review.md)

This page is updated with each release; the deploy checklist asks for it.
