# Listing package: ChatGPT / OpenAI plugin-app directory

Drafted by the AI on 29 Dec 2026. **The founder reads the current OpenAI submission guide before submitting and confirms each rule.** Nothing here is submitted.

Submission guide read by AI (today): https://developers.openai.com/plugins/deploy/submission (and linked plugin/package/guidelines pages referenced there). Founder must re-read the current guide on submission day and update the checklist/date.

## Listing text (draft)

**Name:** Ledger Desk

**Short description:** Monthly bookkeeping close for small retailers — answers from your own books, with sources.

**App description (draft):**
> Ledger Desk keeps the books and closes the month for independent retail shops (1–3 outlets). Ask where the close stands, which questions are waiting, or what a supplier/category cost — answered from your own books with cited sources and an as-of date. Review open questions and approve the close with an explicit confirmation step (nothing posts without approval). One shop, one monthly close at a time. Sign in; your shop's data stays in your own company workspace.

**Category/positioning (draft):** Business / accounting operations (bookkeeping close support). Not tax filing, payroll, inventory, or accounting advice.

## Screenshots to take (none yet)

- [ ] `01-close-status.png` — close status for a made-up company ("Test Bakery"), showing period/status.
- [ ] `02-review-open-questions.png` — review screen/list of open questions (synthetic data only).
- [ ] `03-text-answer-with-source.png` — a text answer citing source/as-of date (text-only fallback).
- [ ] `04-approval-confirmation.png` — confirmation step before an irreversible approval/post action.
- [ ] `05-sign-in-or-company-scope.png` — sign-in/company-scoped view (no real user data shown).

Capture rules: synthetic "Test Bakery" data only; no real names, phone numbers, receipts, or customer data; no secrets/tokens visible.

## Privacy and data-use statements (draft — from venture/docs/security/)

Source docs: `venture/docs/security/security-page.md`, `venture/docs/security/subprocessors.md`, `venture/docs/security/questionnaire.md`, `venture/docs/privacy-notice.md` (if present), `venture/product/docs/stores.md`.

**Privacy summary (draft):**
- Ledger Desk processes business bookkeeping data you provide (transactions, receipts/documents, messages, case records, approvals, usage/audit records) to prepare and close the monthly books. Data is scoped to your company workspace; access is role-based (owner/reviewer/viewer).
- Company/tenant is determined by sign-in/membership, never by model input. Records are stored in Neon Postgres; receipt files in Cloudflare R2; runtime state in Cloudflare Workers/DO/Workflows/Queues as described in `stores.md`.
- AI model providers process prompts/outputs needed for a job. Current/declared providers and status are listed in `subprocessors.md` (Google Gemini used for worker today; others evaluation-only/not customer-data). **We do not train models on customer data.** Provider data-use/retention settings and DPAs are still gaps to confirm before real customer data.
- Privacy filter: a measured layer, not anonymization. Rules-only baseline found 100% of emails/phones/account numbers/test secrets and 0% of person names in the 100-case corpus; real Privacy Filter model measurement pending. The system should fail closed for flows that require masking when the filter is unavailable.
- Logs carry company/tool/correlation id only (no content intended). AI Gateway prompt logging off at deploy (to confirm). Encryption in transit via HTTPS/TLS; at rest relies on provider controls (to confirm/record).
- Retention/deletion: proposals/controls documented; deploy-time deletion adapters and some retention decisions/gaps remain (see `deletion.md`, `security-page.md`). Deletion requests handled by confirming requester and running verified deletion/erasure flow; some records may be retained where law/contract requires.
- Not certified (no SOC 2/ISO/HIPAA claim). No bug bounty. Security contact to be filled before pilot.

**Data-use statement (draft, short):**
> Ledger Desk uses customer-provided bookkeeping data only to deliver the requested bookkeeping/close features for the signed-in company. Data is not sold. We do not use customer data to train AI models. Model subprocessors receive only the minimum data needed for the job; subprocessors and gaps are disclosed in our subprocessor list.

**Founder must confirm before submission:** all statements match current product behavior, signed DPAs/terms, provider settings, retention periods, contact address, and the live privacy notice.

## Test account and test steps (for reviewers) — made-up company only

**Test account (synthetic):**
- Company: `Test Bakery` (made-up). No real customer data.
- User: reviewer test owner account (credentials created at submission time; **do not store credentials in repo**).
- Data: synthetic transactions/receipts/questions for one monthly close period.

**Test steps:**
1. Sign in as the Test Bakery owner test account.
2. Ask: “Where does my close stand for 2026-11?” (or current test period) — expect status answer with source/as-of context.
3. Ask: “Which questions are waiting on me?” — expect open questions list.
4. Open the review screen/list and accept one suggested categorization (synthetic).
5. Ask for a supplier/category breakdown (e.g., “How much did we spend on flour in 2026-11?”) — expect cited answer.
6. Attempt an approval/close action and confirm the confirmation step appears before irreversible action.
7. Open/use in a text-only context and confirm the answer is readable without the UI.

**Reset note:** test workspace uses synthetic data only and can be reset by deleting/reseeding the made-up company.

## Rules checklist (OpenAI plugin submission guide)

Guide: https://developers.openai.com/plugins/deploy/submission (read by AI 29 Dec 2026). This checklist maps visible rules from that page; founder must re-read the full current guide + linked plugin guidelines/package guide before submission.

| Rule (from guide) | Where Ledger Desk meets it | Met? |
| --- | --- | --- |
| Confirm org/project ownership; owner submits or member has Apps Management Write; complete individual/business verification before publishing under name/company. | Submission admin task. Use verified founder/org account; complete Platform org verification in settings. | GAP (submission-time admin action) |
| Follow plugin package guide and plugin guidelines; use Plugin Creator if helpful. | Package/guidelines review needed before ZIP. `venture/product` MCP/plugin work exists but package not assembled here. | GAP |
| Include MCP server in initial ZIP if plugin uses MCP (cannot add MCP to existing skills-only later). | Plan ZIP to include MCP server from start. | GAP (package not built) |
| For remote MCP server: include stable, public HTTPS URL + auth settings in ZIP. | Need deployed stable HTTPS MCP endpoint and auth config in ZIP. Current work is local/staging prep. | GAP |
| Keep private credentials/secrets out of ZIP. | Repo rules forbid secrets; `.env` gitignored. Submission ZIP must be checked. | PARTLY (process rule exists; ZIP not produced) |
| Upload ZIP in Plugins dashboard; fix validation errors; resolve `mcp_auth_incomplete` by checking server auth settings. | Submission-time. | GAP |
| Review Metadata & Skills automated checks; copy/fix issues; upload corrected ZIP. | Submission-time. | GAP |
| Public URLs must be accessible and identify same publisher as submission. | Need public privacy/security/terms/support URLs matching publisher identity. | GAP |
| Skills findings (if any) must be resolved; required scans finish successfully before submit. | No skills package submitted yet; must pass scans when packaged. | GAP |
| Only one MCP server can be connected per plugin. | Design for one MCP server connection. | PARTLY (design intent; confirm package) |
| Complete MCP connect: verify MCP URL/auth, complete domain verification challenge, connect/auth, scan tools, fix issues, reconnect/rescan as needed. | Requires deployed MCP server + domain verification + OAuth/auth setup. | GAP |
| Domain verification required in portal before checking discovered tools. | Submission-time portal step. | GAP |
| Auth config per server: set `extensions["com.openai"].auth.type` (`none`/`mixed`/`oauth`) in mcp.json/.mcp.json in every ZIP incl. updates. For oauth/mixed include `authorizationUrl`, `tokenUrl`, `client.mode`; OAuth endpoints HTTPS. | Must add correct auth metadata to package; current product uses Better Auth/OAuth planning but package metadata not finalized. | GAP |
| Resolve "Complete MCP setup" findings and connection failures before submitting. | Submission-time. | GAP |
| After publication, hosted tool changes scanned automatically; server URL/auth changes require staged MCP update; metadata/skills changes require new ZIP+review. | Operational process to document internally. | GAP (process not documented) |
| Desktop-only/local MCP plugins follow desktop-only instructions and choose Skills only when approved local MCP plugin. | Not desktop-only; remote MCP intended. | N/A |

## Gaps / risks to resolve before submission

- No deployed public MCP HTTPS endpoint + domain verification + OAuth metadata package.
- No verified publisher identity / org verification recorded in repo.
- No public privacy/terms/support URLs matching publisher.
- No DPAs signed; provider data-use/retention settings unconfirmed (subprocessor gaps).
- Security contact address missing; deletion production adapters incomplete.
- Privacy filter real-model measurement pending; do not claim anonymization.
- No screenshots/test account created (must be synthetic).

Date the guide was read by AI: 2026-12-29. Founder date/read confirmation: _not read yet_.
