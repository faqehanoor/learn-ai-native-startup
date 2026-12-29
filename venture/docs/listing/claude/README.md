# Listing package: Claude connector directory

Drafted by the AI on 29 Dec 2026. **The founder reads Anthropic's current Claude connector/extension submission guide before submitting and confirms each rule.** Nothing here is submitted.

Submission guide read by AI (today): attempted to fetch Anthropic's official connector/extension guide from this environment, but the live guide could not be fully retrieved (web search unavailable; Anthropic pages redirected/blocked in this shell). **Founder must read the current official Anthropic guide on submission day and replace/confirm the checklist below.**

## Listing text (draft)

**Name:** Ledger Desk

**One-line value:** Monthly bookkeeping close for small retail shops — answers from your own books.

**Listing description (draft):**
> Ledger Desk helps independent retail owner-managers (1–3 shops) prepare a review-ready monthly bookkeeping close. Connect Claude to Ledger Desk to check close status, see open questions, get supplier/category totals from your own books (with cited source and as-of date), and review/approve close actions with explicit confirmation. Ledger Desk uses company-scoped sign-in and role-based access; it does not post irreversible actions without approval.

**What it does (draft bullets):**
- Shows monthly close status and open questions.
- Answers bookkeeping questions from your own records (typed queries, cited).
- Supports review/approval flows with confirmation before irreversible actions.

**What it does not do:** tax filing, payroll, inventory management, supplier payments, or autonomous posting without owner approval.

## Screenshots to take (none yet)

- [ ] `01-close-status.png` — “Where does my close stand?” result for `Test Bakery` (synthetic).
- [ ] `02-open-questions.png` — open questions / review screen.
- [ ] `03-cited-answer.png` — supplier/category answer with source + as-of date.
- [ ] `04-approval-confirmation.png` — explicit confirmation before approval/post action.
- [ ] `05-text-fallback.png` — readable text-only response (no UI dependency).

Capture rules: synthetic "Test Bakery" data only; no real names, phone numbers, receipts, or customer data; no secrets/tokens visible.

## Privacy and data-use statements (draft — from venture/docs/security/)

Source docs: `venture/docs/security/security-page.md`, `venture/docs/security/subprocessors.md`, `venture/docs/security/questionnaire.md`, `venture/product/docs/stores.md`.

**Privacy summary (draft):**
- Ledger Desk processes bookkeeping data provided by the signed-in company (transactions, receipts/documents, messages, case records, approvals, usage/audit records) to deliver close/bookkeeping features.
- Tenant isolation: company comes from sign-in/membership, never from tool input/model text. Role-based access (owner/reviewer/viewer). Data stored in Neon (records) and Cloudflare R2 (receipts); runtime on Cloudflare Workers/DO/Workflows/Queues per `stores.md`.
- AI/model providers receive only data needed for a job; no training on customer data. Provider/DPA/data-use settings are disclosed as gaps until confirmed (see `subprocessors.md`).
- Privacy filter is a measured layer, not anonymization. Rules-only baseline: 100% emails/phones/account numbers/test secrets; 0% person names; real model measurement pending. Flows that require masking must fail closed when filter unavailable.
- Logs intended to carry company/tool/correlation id only (no content). Prompt logging off at deploy (confirm). HTTPS/TLS in transit; at-rest relies on provider controls (confirm/record).
- Deletion/retention: documented controls with known gaps (deploy-time deletion adapters, backup rotation, retention confirmations). Some records may be retained where law/contract requires.
- Not certified (no SOC 2/ISO/HIPAA). Security contact to be filled before pilot.

**Data-use statement (draft, short):**
> Ledger Desk accesses only the connected company’s bookkeeping data needed to answer requests and run close workflows. Data is used to provide the service, not sold, and not used to train AI models. Subprocessors and current security/privacy gaps are disclosed in our security documentation.

**Founder must confirm before submission:** statements match live behavior, provider terms/DPA status, retention/deletion reality, and the public privacy notice.

## Test account and test steps (for reviewers) — made-up company only

**Test account (synthetic):**
- Company: `Test Bakery` (made-up). No real customer data.
- User: reviewer test owner account (credentials created at submission time; **do not store credentials in repo**).
- Data: synthetic one-month close (transactions, one receipt, open questions).

**Test steps:**
1. Sign in/connect as Test Bakery owner.
2. Call/status: ask “Where does my close stand for 2026-11?” — expect scoped status.
3. Ask “Which questions are waiting on me?” — expect open questions.
4. Ask “How much did we spend on flour in 2026-11?” — expect cited/as-of answer.
5. Open review flow and accept one synthetic suggestion.
6. Attempt approval/close and verify explicit confirmation is required before irreversible action.
7. Confirm no cross-company data is visible; confirm text-only fallback works.

**Reset note:** synthetic workspace only; reset by reseeding/deleting made-up company.

## Rules checklist (Anthropic Claude directory) — VERIFY AGAINST CURRENT OFFICIAL GUIDE

I could not fully fetch the official Anthropic guide in this environment. The rows below are a **draft checklist to verify**, not the official rule list. Founder must replace with the exact current rules and date read.

| Rule (to verify in current Anthropic guide) | Where Ledger Desk meets it | Met? |
| --- | --- | --- |
| Connector uses a clear, accurate name/description and does not misrepresent capabilities. | Draft listing text states scope and non-goals (no tax/payroll/inventory/autonomous posting). | PARTLY (draft only) |
| MCP/connector endpoint is stable, secure (HTTPS), and reachable. | Needs deployed public HTTPS endpoint; staging/local only today. | GAP |
| Authentication is required and scoped to the user/company; least privilege. | Better Auth + tenant module + role checks exist in product; connector auth packaging/deploy needs confirmation. | PARTLY |
| No secrets/credentials exposed in listing, screenshots, or package. | Repo rules + `.env` gitignored; screenshot/test-account rules documented. | PARTLY (process rule) |
| Privacy policy/data-use disclosure provided and accurate (what data accessed, how used, shared, retained/deleted). | Draft statements from security docs; public URL still needed; gaps disclosed. | GAP |
| Test account/demo steps provided; synthetic data only. | Included above. | YES (draft package) |
| Tool actions are safe: destructive/irreversible actions require explicit confirmation and appropriate auth. | Product has approval/confirmation flows; must be verified in connector UX. | PARTLY |
| Handles errors safely; no leakage of other users’ data; prompt-injection/content is treated as data not instructions. | Tenant isolation tests exist; injected-invoice test exists; full connector hardening review needed. | PARTLY |
| Support/contact info and ownership identity are clear. | Security contact is currently "to be filled before pilot". | GAP |
| Submission metadata/assets (icons/screenshots) meet current format/size/content rules. | Screenshot list prepared; assets not created. | GAP |
| Complies with current Anthropic connector/directory policy, safety, and review requirements. | Must be checked against the live official guide. | GAP (not verified) |

## Gaps / risks to resolve before submission

- Live Anthropic connector-directory rules not fetched in this environment — founder must read current official guide.
- No deployed public HTTPS MCP connector endpoint for Claude directory submission.
- No public privacy/terms/support URLs and no final security contact.
- DPA/provider data-use/retention settings unconfirmed; privacy-filter real-model measurement pending.
- Need real screenshots/assets and a real (synthetic) reviewer test account.

Date the guide was read by AI: 2026-12-29 (partial/unverified; official guide not fully fetched). Founder date/read confirmation: _not read yet_.
