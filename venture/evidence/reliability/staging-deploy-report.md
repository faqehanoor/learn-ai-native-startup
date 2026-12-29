# Staging/production deploy report �?" DRAFT (PENDING REAL DEPLOY)

**Status:** APPROVED AS DRAFT TEMPLATE (founder approved 2026-12-29) �?" not evidence until a real deploy is run and recorded.

## Deploy record
- Date/time:
- Environment: staging / production
- Component: (worker / auth-worker / MCP / weekly brief cron)
- Version/commit/tag:
- Deployer (role): Founder
- Approver (role): Founder

## Pre-deploy checks
- [ ] Tests pass (command + result):
- [ ] No secrets in diff
- [ ] Migration reviewed (if any):
- [ ] Rollback plan:

## Deploy steps (actual)
1.
2.
3.

## Post-deploy verification
- [ ] Health endpoint OK
- [ ] Auth/sign-in flow OK (if applicable)
- [ ] MCP/tool call OK (synthetic test company)
- [ ] Tenant isolation smoke check OK
- [ ] Cron/brief wiring confirmed (if applicable)
- [ ] Logs/alerts clean

## Result
- Outcome: SUCCESS / FAIL / ROLLBACK
- Issues found:
- Rollback performed? yes/no
- Evidence (logs/screenshots, sanitized):

**Founder confirmed:** __________________  **Date:** __________

---

## Real smoke check (recorded 2026-12-29, read-only; NOT a full deploy)

**Environment mapping (2026-12-30):** Founder confirmed `https://ledger-desk-staging.learn-mcp-step-14.workers.dev` is **staging** (matches `wrangler.jsonc`). Founder confirmed `https://learn-mcp-step-21.learn-mcp-step-14.workers.dev` is **production** (self-reported; no separate deploy/config proof attached in repo).

**Status:** PARTIAL EVIDENCE (live endpoint smoke check only). This is not a full deploy record.

- Date/time: 2026-12-29 (local run by AI assistant with founder permission to use configured Cloudflare account)
- Environment: staging (`ledger-desk-staging.learn-mcp-step-14.workers.dev`, founder-confirmed)
- Components checked (already deployed):
  - `ledger-desk-staging` (auth worker) — `https://ledger-desk-staging.learn-mcp-step-14.workers.dev`
  - `ledger-desk-pi-staging` — `https://ledger-desk-pi-staging.learn-mcp-step-14.workers.dev`

### Read-only checks performed

| Check | URL | Result |
|---|---|---|
| GET /mcp (auth worker) | `/mcp` | 405 Method not allowed (endpoint exists; GET not allowed) |
| POST /mcp initialize without auth | `/mcp` | 401 JSON-RPC error `missing authorization header` (correct unauthenticated response) |
| GET /api/v1/balances without auth | `/api/v1/balances` | 401 `{"error":"not-signed-in","message":"You must be signed in."}` |
| GET /.well-known/oauth-protected-resource | `/.well-known/oauth-protected-resource` | 200; resource points to staging `/mcp`, authorization server points to staging `/api/auth` |
| GET /health (pi-staging) | `/health` | 200 `{"status":"ok"}` |
| GET /mcp (pi-staging, no company context) | `/mcp` | 400 `{"error":"company-required"}` |

### Not verified in this smoke check
- [ ] Auth/sign-in flow end-to-end
- [ ] Authenticated MCP tool call on a synthetic test company
- [ ] Tenant isolation smoke check on live deployment
- [ ] Cron/brief wiring confirmed
- [ ] Logs/alerts clean
- [x] Production URL confirmed by founder: `https://learn-mcp-step-21.learn-mcp-step-14.workers.dev` (self-reported)
- [ ] Authenticated end-to-end MCP tool call proof (redacted)
- [ ] Tenant-isolation smoke check proof on live deployment
- [ ] Cron/logs/alerts confirmation
- [ ] Fresh deploy steps/rollback

**Result:** Staging and production URLs are both live and reject unauthenticated/mis-scoped requests as expected (read-only smoke checks). Production role is founder-confirmed; deeper production verification proof is still needed.

## Live worker smoke check (URL provided by founder, 2026-12-29)

**Status:** PARTIAL EVIDENCE (read-only smoke check). Founder confirmed this URL is **production** (2026-12-30, self-reported). No authenticated/tenant-isolation/cron-log proof attached.

- URL: https://learn-mcp-step-21.learn-mcp-step-14.workers.dev (production, founder-confirmed)

| Check | Result |
|---|---|
| GET /mcp (no auth) | 401 JSON-RPC missing authorization header |
| GET /.well-known/oauth-protected-resource | 200; resource points to /mcp, authorization server points to /api/auth |
| GET /api/v1/balances (no auth) | 404 Not Found (route not exposed on this worker) |
| GET /health | 404 Not Found (route not exposed on this worker) |

**Not verified:** auth flow, authenticated MCP tool call, tenant isolation on live deploy, cron/logs/alerts, which environment this URL represents.
