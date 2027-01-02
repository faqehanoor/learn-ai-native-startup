# Privacy notice (draft)

Draft, 20 Dec 2026, for the pilot. Plain words, not legal advice: **a lawyer should read this
before real customer data arrives.**

## What we collect, and why

| What | Why | Where it is kept |
| --- | --- | --- |
| Your business's books: transactions, bank lines, entries, accounts | To keep and close your month | Our database, separated per company |
| Receipts and documents you send | To record expenses and keep the evidence | Our file storage under your company's own prefix |
| Messages you send us (chat, WhatsApp) | To do what you ask and answer you | Your conversation's storage |
| Answers you give to our questions, and decisions | The record of how your close was done | Your case file, append-only |
| Who approved what, and when | The audit trail | Our database |
| Usage: jobs, model, tokens, cost, review time | To measure and improve the work | Our database, per company |

We do not ask for more than the work needs, and we never put your data in a public repository.

## Who can see it

- Your own company's people, by their role (owner, reviewer or viewer).
- The reviewer you name for your close.
- Our team, only when needed to run the service for you.
- Model providers (founder confirmed, 2 Jan 2027 - verify settings before each pilot): The AI worker sends prompts and outputs needed for a job through Cloudflare AI Gateway. Default model provider: Anthropic (Claude) via AI Gateway (model ID recorded in deployment config). Embeddings/search use Cloudflare Workers AI (`bge-m3`) for search features. Provider data-use/training and retention settings are checked before the pilot starts, and the no-training / retention-limited option is selected where available. AI Gateway prompt/response logging is kept off at deploy unless explicitly turned on for debugging, and any logging retention is confirmed before use. History/context sent to a model is limited to the current job context and the records needed for that job, not the full customer history unless required. WhatsApp (if used) is handled through WhatsApp Cloud API (Meta) under its terms; only messages needed for the bookkeeping job are processed. Payments (if used) are handled by Stripe (test mode during build) under its terms; Ledger Desk does not store card numbers. We send only what the job needs and confirm each provider's data-use/retention setting before the pilot starts.

We never share your data with another customer, and one company's data is kept apart from another's in every store.

## How long we keep it

- Books and audit records: as long as you are a customer, then as long as the law where you
  and we operate requires (your accountant can say how long; in the pilot we suggest seven
  years for books, and you decide).
- Receipts and messages: until you delete them, or you leave (then the period in the pilot
  terms).
- Usage rows: twelve months, then aggregated without your identity.

## How to get it deleted

Write to us and ask. We delete your company's data from every store we can, tell you what
was deleted and what we must keep (for example, records a law requires), and verify it. The
details are in `venture/product/docs/deletion.md` once step 30 is done.

## Your choices

You can see, correct and ask us to delete your data. You can ask which model provider saw a
document. You can leave at any time.

## Contact

Privacy requests: `privacy@[your-domain]` (replace `[your-domain]` with your real domain before the pilot), answered by the founder.
