# Outreach setup (channel: outbound DMs to shop owners)

Drafted 2026-12-29. **Founder approves every batch before anything is sent.** No messages are sent by AI. No personal details go in Git.

## Channel
Outbound direct messages to independent retail shop owners (Gulshan-e-Iqbal beachhead; 1–2 outlets). See `venture/docs/channel.md` and `venture/evidence/channel/experiment-01..03.md`.

## Tracker (Git-safe)

- Git tracker (IDs/segment/status/date only): `venture/evidence/channel/tracker.csv`
- Contact details (names, phone numbers, handles, addresses) stay **outside the repo** in a private file controlled by the founder (not committed). The private file may map an ID to contact details; Git never does.
- Status values: `new`, `contacted-1`, `contacted-2`, `replied`, `call`, `demo`, `pilot`, `no`, `stopped` (asked to stop / do not contact).

## Message templates (draft — founder reviews before use)

Use plain language. No unproven claims. No personal data. Do not promise price/outcome you cannot prove.

### Template A (pain-first, exp-02)
> Assalam o alaikum. I’m working with small shop owners on month-end bookkeeping (matching sales, receipts, and bank entries). If you handle your shop’s books, can I ask one question: what takes the most time at month end? If it’s useful, I can share a short 15-minute call slot. Reply “stop” anytime and I won’t message again.

### Template B (accountant-respecting, exp-03)
> Assalam o alaikum. I’m building a small service that prepares a review-ready month-end bookkeeping package for shop owners, so your accountant can check and you approve it (it doesn’t replace your accountant). If you’re open to it, may I ask: how do you handle month-end records today? Reply “stop” anytime and I won’t message again.

### Follow-up 1 (max 2 follow-ups total)
> Just a gentle follow-up on my last message. If month-end bookkeeping is not a problem for you, no worries at all. If it is, I’m happy to hear your experience in a short call. Reply “stop” anytime.

### Follow-up 2 (final)
> Last follow-up from me. If you’d like, I can share a 15-minute slot to understand your month-end process. If not, I’ll close this here. Thank you.

## Follow-up cadence (max 2 follow-ups)

- Day 0: first message (batch approved by founder).
- Day 3: follow-up 1 only if no reply and not `stopped`.
- Day 7: follow-up 2 only if no reply and not `stopped`. Then stop.
- Stop immediately on any “stop / not interested / don’t contact” response; mark `stopped`/`no`. Never message again.

## Approval gate (required)

1. Draft batch is prepared from the tracker (IDs/segments/statuses only).
2. Founder reviews the exact messages + recipient IDs.
3. Founder approves the batch (written approval in notes/chat).
4. Only then messages are sent by the founder (or a tool the founder explicitly runs). 
5. Tracker is updated with status/date (no contact details).

## Schedule (founder chooses one)

- **Option A — Scheduled Claude task (no product code):** a scheduled task drafts the next batch from `venture/evidence/channel/tracker.csv` and posts it for founder approval. Nothing is sent automatically.
- **Option B — Cron Trigger in `venture/product/` (code):** a Cron Trigger prepares a draft batch (and/or reminder) on a schedule; delivery still requires founder approval. Needs code + deploy approval; no secrets in chat.

**Founder choice (to confirm):** ____ (A or B). Until chosen, batches are drafted manually on request.

## Unsolicited-message rules (Pakistan) — where you must check (not legal advice)

I cannot state the rules from memory. Before sending unsolicited messages, check the official/current sources and get qualified local advice:

- **PTA (Pakistan Telecommunication Authority)** — official regulations/guidance on unsolicited communications/spam/telemarketing (check PTA’s current rules and any “Do Not Call/unsolicited communication” regime on pta.gov.pk).
- **PECA 2016 (Prevention of Electronic Crimes Act)** and any applicable rules — check the official text/current enforcement guidance for electronic communications.
- **Platform terms/policies** for the DM medium you use (Meta/Instagram/WhatsApp/Facebook) — consent, opt-out, messaging limits, and business-messaging rules.
- **Your own consent/opt-out record** — keep evidence of consent/opt-out outside Git; honour “stop” immediately.
- **Qualified local adviser** — confirm what applies to your exact message type, channel, and business before scaling.

Also follow `docs/privacy-and-evidence.md`: no real names/contact details in the repo; no invented evidence.