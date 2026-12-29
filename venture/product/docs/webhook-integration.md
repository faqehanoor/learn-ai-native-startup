# Integration: “Month ready to sign” webhook (v1)

**Status:** code + tests (no deployment). Step 45 deep integration (customer-buildable).

## What it does
Sends a signed webhook when a close reaches `close.ready_to_approve` (month ready for reviewer/accountant sign-off).

## Contract
- **Versioned:** payload `version: "v1"`.
- **Company-scoped:** config is per company; delivery refuses if `config.companyId !== event.companyId`.
- **Signed:** `x-ledgerdesk-signature: v1=<hex-hmac-sha256(body, secret)>` (HMAC-SHA256). Receiver verifies with timing-safe compare.
- **Minimal payload:** ids/type/period/summary/at only — no record contents.
- **Event filter:** only `close.ready_to_approve` is delivered by this integration.

## Headers
- `content-type: application/json`
- `x-ledgerdesk-event: close.ready_to_approve`
- `x-ledgerdesk-signature: v1=...`
- `x-ledgerdesk-version: v1`

## Code/tests
- `src/integrations/webhook.ts`
- `test/integrations/webhook.test.ts` (4 passing)

## Notes
- Secret is supplied by deployment config (never in repo). 
- Delivery uses an injected fetcher; production wiring/retries/DLQ follow platform policy (not wired here).