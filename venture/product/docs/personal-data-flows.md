# Personal data flows

Draft, 20 Dec 2026 (action column drafted 29 Dec 2026; confirmed by founder 29 Dec 2026). Every flow in which customer text leaves our control or is kept longer than the job needs. The **action** column is the founder's.

The flows are read from `venture/product/` and `docs/stores.md`. "Needs it?" asks whether the destination actually needs the personal part to do its job.

**Confirmed by founder (29 Dec 2026).** Based on founder decision (2026-12-29): prioritize preventing missed personal data over over-masking, especially external flows/logs/eval sets; preserve business names, amounts, supplier info, and other bookkeeping values needed for accurate processing.

| # | Flow | Where the text goes | Personal data it can carry | Needs it? | Action (founder, confirmed) |
| --- | --- | --- | --- | --- | --- |
| 1 | `worker.categorize.model-request` | The model provider, through Pi (Gemini today) | Owner messages, receipt text, bank lines: payee names, phones, account numbers | The work, not the identifiers: a category needs "salary", not the account number | **mask and restore** — mask personal identifiers before provider; keep mapping in Neon (RLS, company-scoped) so code can restore real payee/IDs only where needed; preserve business context/amounts/category cues. |
| 2 | `worker.answer.model-request` (`ask_books`) | The model provider | The owner's question and the entries it names | Financial data yes; a person's phone or account number no | **mask and restore** — mask personal identifiers in question/entries sent to provider; restore only in code for governed output; preserve amounts, dates, supplier/business names needed for the answer. |
| 3 | `close.workflow.model-request` | The model provider | Month's transactions, questions and answers | The amounts and categories; rarely the identifiers | **mask and restore** — mask personal identifiers before provider; restore in code when posting/producing the close; keep business/category/amount evidence intact. |
| 4 | `mcp.connector.request` | Claude / ChatGPT (the host) | What the customer typed, plus tool arguments | The host already has what the user typed | **pass** — host already received the user's text; do not duplicate/mutate the user's own message, but do not send extra personal data beyond what request needs. |
| 5 | `mcp.connector.response` | Claude / ChatGPT | Tool results: records, close status, questions | The records the user asked for, filtered by role | **pass (role-filtered/minimized)** — return only role-allowed records needed for the request; never include secrets/hidden fields; personal data only when the signed-in role legitimately needs it. |
| 6 | `worker.logs` | Cloudflare Workers logs | Today the app logs nothing (grep: no console calls); platform metadata (URL, status, timing) | No content is needed | **refuse** — never log message/document content or personal identifiers; logs keep company/tool/correlation id only. |
| 7 | `otel.traces` | Cloudflare tracing (when enabled) | Model call metadata; prompts only if recorded | Not yet enabled; prompts are not needed | **mask** (or disable content) — no prompt/document content in traces; if tracing enabled, scrub/mask any personal fields before export. |
| 8 | `ai-gateway.logs` | Cloudflare AI Gateway (when routed) | Request and response bodies by default | Logs can be disabled or redacted; needed? | **refuse/mask** — prompt logging off; if any body logging is unavoidable, mask personal identifiers and minimize retention; prefer no content. |
| 9 | `messaging.whatsapp.webhook` | Meta (the channel) | The message, phone number, media | Meta already has it: it is the channel | **pass (channel-minimized)** — Meta already has the message; accept only what’s needed, process through our privacy module before forwarding to models/logs/storage; do not copy unnecessarily. |
| 10 | `messaging.whatsapp.reply` | Meta | Our reply text | Only what the reply needs | **mask/minimize** — send only the necessary reply; avoid echoing full personal identifiers (account/phone/CNIC) unless strictly required for the user’s task. |
| 11 | `storage.r2.receipts` | R2, `company:<companyId>:receipts:<sha256>` | Receipt images (may show names, cards, phones) | Kept as evidence for the close; the model needs the totals, not the card number | **pass (protected original)** — keep original receipt as evidence in company-scoped R2; restrict access; when extracting text for models, mask personal identifiers and keep totals/business evidence. |
| 12 | `storage.neon.case-file` | Neon, per company under forced RLS | Matters and records: text of episodes, claims, decisions | Yes, it is the customer's own record | **pass (protected original)** — store as company-scoped governed record (RLS); restrict by role; separate masked derivatives used for model/eval flows. |
| 13 | `storage.neon.door-records` | Neon, per company under forced RLS | Decisions, intents, evidence, idempotency, approval marks | Yes, it is the governed record | **pass (protected original)** — governed record under RLS; minimize personal content in free-text fields; no model/log exposure without masking. |
| 14 | `storage.neon.placeholder-mapping` | Neon, per company under forced RLS | Placeholder -> real value (this step) | Only until the restoring code has run; retention decision below | **pass (protected, strict)** — store only in Neon under RLS/company key; never send to models/logs; delete by retention job and company deletion. |
| 15 | `storage.neon.usage` | Neon, per company under forced RLS | Worker/activity, model, tokens, cost, review minutes, job id - no content | Yes for billing and improvement; no content | **pass (no content)** — keep metadata only; refuse any prompt/document content in usage rows. |
| 16 | `approval.link` | The reviewer's inbox / the signed URL | Company, person and intent ids in a signed token | The ids, not customer text | **pass (minimized)** — signed token carries only required IDs/expiry; no customer text or personal bookkeeping content in link. |
| 17 | `eval.tool-selection` | The repo | Twenty requests written by us | No personal data (checked) | **pass (synthetic only)** — keep synthetic/made-up data only; no real personal or customer data. |
| 18 | `eval.privacy-corpus` | The repo | 100 synthetic texts, made-up people only | No real personal data | **pass (synthetic only)** — made-up people/values only; no real personal or customer data. |
| 19 | `search.index` (step 32, not built) | Neon pgvector | Passages of documents | Not yet; decide when it exists | **mask (default when built)** — index masked/minimized passages only unless a specific field proves necessary; company-scoped RLS; no raw personal identifiers. |
| 20 | `worker.memory` (step 43, not built) | Neon pgvector | Lessons and their provenance | Not yet; decide when it exists | **mask/refuse personal content (default when built)** — store de-identified lessons/provenance only; never store raw personal identifiers or secrets. |

## Retention of the placeholder mapping (founder's decision — confirmed)

The mapping is personal data itself. It is kept no longer than the flows that
restore from it need it.

> **Confirmed (29 Dec 2026):** Keep placeholder mappings for **30 days** (or until the related job/conversation is completed and deletion runs, whichever is sooner), then auto-delete by retention job; delete immediately on company/conversation deletion request. Reason: long enough for restore/debug within the close window, but no longer than needed; minimizes retained personal data.

## The two hardest choices (founder — confirmed, recorded in decision log)

1. **Model-provider calls (mask+restore) vs pass/mask-only:** chose **mask and restore** so missed personal data is prevented before provider exposure, while real business values can still be restored in code for accurate bookkeeping/close.
2. **Logs/AI Gateway/traces:** chose **strict refuse/mask (no content)** over keeping raw text for debugging, because leak risk is higher than debug convenience; use correlation IDs and synthetic/repro data instead.
