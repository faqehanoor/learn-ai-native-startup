# Deletion: what it covers, and where the guarantee stops

Drafted with my AI (20 Dec 2026; updated for step 30). The logic is `src/deletion/deletion.ts`, run by
`scripts/delete-company.ts` and `scripts/delete-conversation.ts`; every store is listed in
`stores.md`. The dry-run (`--dry-run`) shows the lineage and verification on a made-up company with no real data touched.

## How a customer asks

1. The customer writes to us (the address in the privacy notice) and says what to delete: one
   conversation, or the company.
2. We confirm who is asking (the owner, or a person the owner names).
3. We run the script against production, with `--confirm`, and we keep its lineage record.
4. We send the customer the record: what was deleted from where, what was verified, and what we
   could not delete and why.

## What deletion covers

- Every store in `stores.md` that we control: Neon rows (memberships/app rows), case-file and door-record personal content (erased), approvals, idempotency keys, confirmation codes, API keys, connector credential refs, placeholder mappings, search documents/passages, company skills/connection rules, usage rows, queued events, Durable Objects (conversations, coordinator, screen drafts), Workflows, R2 receipt files (`org:<companyId>/...` prefix), and phone-number links.
- Append-only records (the case files and the door's records) are **erased, not rewritten**: the
  personal content is replaced with a marker, an erasure record is appended saying what went,
  when and at whose request, and the matter's shape, its decisions and their ids stay. Evidence is kept only where law or contract requires it.
- Verification: after deleting, each store is counted again, and the record is marked
  **incomplete** if anything remains (it is never reported as a clean deletion). The lineage record names every store, what was removed, what remains, and what was kept and why.

## What deletion does not cover (honestly)

- The messaging platform's copies of messages (Meta/WhatsApp keeps its own copies under its terms; we delete our side and unlink the number).
- The model providers' records of prompts and outputs (their retention; we pick providers that
  don't train on customer data and send only what a job needs).
- AI Gateway logs: kept by the gateway's retention setting (prompt logging is off at deploy; no per-tenant delete).
- Worker/MCP logs: platform retention set at deploy; not individually deletable per tenant.
- Backups and platform copies: they expire by rotation (the rotation period is set at deploy and
  written here before the first pilot).
- Records a law or contract requires us to keep: the books and the audit trail for the required period, with personal content erased where allowed.
- Knowledge passages (`knowledge_passages`) are the shared expert rules (no customer data) and are not per-company data.

## How long we keep things (decided by founder - see `venture/docs/decision-log.md`, 2026-12-29)

The founder confirmed these retention periods (draft reasons to be confirmed with a qualified local accountant/lawyer for Pakistan where noted).

| Record | Kept after the customer leaves | Why |
| --- | --- | --- |
| Books, entries, decisions, evidence (case/door audit shape) | 7 years | bookkeeping/tax record-keeping duty; confirm with a qualified local accountant/lawyer for Pakistan |
| Receipts (R2) | 7 years (with the books) | evidence for entries; same duty as books |
| Conversations and drafts | 30 days | support/disputes window, then gone |
| Usage rows | 12 months, then aggregated without identity | measurement; no need to keep identifiable rows |
| Logs and gateway logs | platform's shortest setting | never needed for books; minimize retained personal data |
| API keys, connector refs, phone links, placeholder mappings, search index, company skills/connection rules | deleted at once on confirmed request | no reason to keep after exit |
| Case-file/door personal content | erased on confirmed request (erasure record appended) | honours deletion while keeping required audit shape |

## Proof (dry-run, made-up company)

`scripts/delete-company.ts --company made-up-co --requested-by owner --dry-run` (in-memory world, no real data) produced a lineage record with `complete: true`, `remaining: 0` for every store, and a `kept` list naming messaging-platform copies, model-provider records, AI Gateway logs, Worker/MCP logs, backups/platform copies, and records required by law/contract. `scripts/delete-conversation.ts --company made-up-co --conversation c1 --requested-by owner --dry-run` produces the conversation-scoped lineage.

## What is not built yet

- Deploy-time adapters for Neon, R2 and Durable Objects (scripts currently run on the made-up in-memory world with `--dry-run`; `--confirm` refuses until real adapters exist). Running on a real Neon branch from staging requires the founder's configured DB/bucket/DO bindings.
- Backups/platform-copy rotation period must be set at deploy and written here before the first pilot.
- The 7-year bookkeeping/tax retention basis should be confirmed with a qualified local accountant/lawyer for Pakistan before a real customer relies on it.
