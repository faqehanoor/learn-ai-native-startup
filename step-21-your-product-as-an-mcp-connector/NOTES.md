# Step 21: Your Product as an MCP Connector

**Done when (drafted with my AI, confirm it is yours):** a stateless MCP server at `/mcp` exposes the same tools as the worker plus resources and one prompt; every call is signed in and resolves person, company and role; the role is checked per tool; a record that says "ignore your instructions" is data; the tool-selection eval scores at least 18 of 20; and the connector works in Claude and ChatGPT.

## What I did (with my AI, 19 Dec 2026)

- `src/mcp/server.ts`: a stateless JSON-RPC handler - `initialize`, `tools/list` (from the shared registry), `tools/call` (role check, validation, structured output, a text summary marked as data), `resources/list` and `resources/read` (chart of accounts, month report, both scoped to the caller), `prompts/list` and `prompts/get` (`prepare_close`).
- `ask_books`: three typed queries (spend by category, by supplier, compare periods) computed exactly in code, with the period, the as-of date, the entries behind the total, and an abstention for a future period. A viewer never sees owner-only lines (payroll) and the total leaves them out.
- Logs per call with the company, the tool and a correlation id, never the contents.
- `docs/mcp-tools.md`: each tool's when/when not, inputs, output, errors and hints.
- `evals/tool-selection.jsonl`: twenty requests (three or more that need no tool, two ambiguous) with the tool that should be chosen; `scripts/score-tool-selection.ts` scores the choices, with its scoring tested (`test/tool-selection.test.ts`).
- Tests in `test/mcp.test.ts`: shared registry, validation, cross-tenant, viewer, injection, exact totals and viewer hiding, resources, prompt, expired token, logs without contents.

## What is not proven yet

- The connector has not run in Claude or ChatGPT (no deploy), and no `claude.png` / `chatgpt.png` exists.
- The tool-selection eval has no model score yet (it needs a key): the expected choices exist, the model's choices do not.

## NEEDS HUMAN (exactly what I must do)

1. Deploy the MCP server, connect it in Claude and ChatGPT (OAuth through Better Auth), and save the screenshots.
2. Run the tool-selection eval with a key and record the score; for every miss, propose a description change and decide which to make.
3. Practice questions; commit, tag `step-21-done`, push.

## Gilsdorf rounds

- **Round 1: 9/10.** Strong: one registry for both faces, every tool guarded in code, an injection test, exact money, and an eval with expected choices. Below 10: no real client run, no selection score.

## Practice questions

Pending: to be answered on my own.

## Update (19 Dec 2026): the demo connector is deployed

- `/mcp` on `ledger-desk-staging` (version `94aa1225`): a staging-only, read-only **demo** connector - one long random key (the Worker secret `DEMO_CONNECTOR_KEY`), one made-up company as a viewer, only `get_close_status`, `list_open_questions` and `ask_books`, with demo instructions. **Not OAuth.**
- Live without a key: **401** for a missing and for a wrong key; `GET /mcp` **405**; with `DEMO_MODE=production`: **403**.
- Unit tests: the strict schema **rejects a `companyId` argument**; the injection record is returned **as data**; a viewer cannot reach `approve_close` (filtered); the logs hold company, tool and correlation id only; the demo world answers the flour question with **PKR 1060.50** computed in code.
- **Still NOT done:** OAuth through Better Auth (Option 1), testing in Claude and ChatGPT (`claude.png`, `chatgpt.png`), the tool-selection score, practice and reflection. The correct-key path is the founder's own test.

## Reflection

Pending: three lines in my own words.
