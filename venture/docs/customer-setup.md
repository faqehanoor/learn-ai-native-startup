# One customer, end to end: install, approval, update

Drafted for step 40. **Walk-through status:** not yet walked through by the founder. Do this with one real pilot (record no personal details here) or with a made-up company, then fill the "What broke" table below.

**Made-up test company used for staging/demo:** `company-a` ("North Star Books", made-up) via the staging demo connector (read-only, staging only). This is not a real customer and holds no real data.

## 1. Install (one customer company, on its host)

Pick the route that matches the customer's AI app. All routes reach the same Ledger Desk connector/server; the paid check and the data stay on Ledger Desk's server.

- **Claude (plugin):** install the Ledger Desk plugin (version 0.1.0 from `venture/plugin/`). The plugin bundles the usage skill, the commands (`/close-status`, `/open-questions`, `/review-close`) and the connector config. Local/test install (Claude Code): `claude --plugin-dir ./venture/plugin` (confirm the current flag in the Claude Code plugins docs). Then connect the bundled connector and sign in.
- **ChatGPT (app):** add the Ledger Desk app from the ChatGPT app directory once listed, or add the connector by its URL until then. Sign in when prompted.
- **Direct install by URL (any supported MCP host):** add the remote MCP connector by URL. Staging (demo, read-only, made-up company only): `https://ledger-desk-pi-staging.learn-mcp-step-14.workers.dev/mcp` — confirm this is the deployed stage-5 `/mcp` endpoint before relying on it; the demo connector requires the staging demo bearer key (secret, held by the founder, never in files/chat) and serves only the made-up company. Production connector URL: **pending** (record here when deployed).

What the customer sees: the connector appears in their AI app; no Ledger Desk rules, prices, or customer data are in the plugin itself.

## 2. Sign in

- The person clicks connect/sign in and completes the host's OAuth/sign-in flow to Ledger Desk.
- Ledger Desk resolves the person, company, and role from the signed-in session/membership (never from chat text, never from the model). 
- The made-up staging demo connector maps to the fixed made-up company (`company-a`, viewer) for testing only; real customers get their own company from sign-in.

## 3. Administrator approval (organization)

- If the customer's organization requires an administrator to approve new connectors/plugins/apps, an org admin approves Ledger Desk in the host's admin/settings console (Claude / ChatGPT / the org's MCP controls, depending on host). A non-admin member cannot approve it for the whole organization.
- After approval, the member reconnects or retries the first action.
- If no org approval is required, the signed-in member can proceed after sign-in.

## 4. Connect and run the first job

- Confirm the connector is connected (the host shows the Ledger Desk tools). 
- First job (safe, read-only): ask “where does my close stand?” or run `/close-status` for the current month (`YYYY-MM`). Expected result: the close state (open/pending question/record count) from the connector, or a plain “not connected / not configured” message — never invented numbers.
- Second check: `/open-questions` to list waiting questions (the person answers in their own review flow; the agent never answers for them).
- `/review-close` opens the review screen for a named month; it requires the full connector (not the read-only demo tool set).
- If a tool is gated (unpaid / not allowed), the server returns a refusal pointing to a plans/payment page (never a checkout). Reads stay open.

## 5. How an update reaches them

- **Plugin:** bump the version in `venture/plugin/.claude-plugin/plugin.json`, add a `CHANGELOG.md` entry, and publish/update the plugin package. Customers update the plugin through the host's plugin update mechanism (or reinstall the new version). The connector URL and the customer's sign-in remain; no customer data is inside the plugin.
- **ChatGPT app / directory listing:** submit the updated listing/app per the host's review process; customers receive the update when the host rolls it out.
- **Direct URL connector:** the server updates behind the same URL; customers keep the same connection (they may need to reconnect if auth/config changed). 
- **What to watch on update:** connector settings lost, auth prompt loop, tool list changed/missing, or an error on first call after update. Roll back by reinstalling the previous plugin version / previous known-good server version.

## Walk-through record (fill in after the real or made-up-company walk-through)

| Stage | Result (pass/fail) | What broke / notes (no personal details) |
| --- | --- | --- |
| Install (which route: plugin / ChatGPT app / URL) |  |  |
| Sign in |  |  |
| Administrator approval |  |  |
| First job (`/close-status` or equivalent) |  |  |
| Update to a new version |  |  |

## Submission / outcome log (founder fills in)

- Claude connector directory: submitted? date / outcome / link-or-id (no secrets). 
- ChatGPT app submission: submitted? date / outcome / link-or-id.
- Direct install (URL): available? URL confirmed?
- If customers use neither Claude nor ChatGPT: plugin built and tested; submission skipped — reason recorded in `NOTES.md`.
