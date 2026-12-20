# Architecture: Ledger Desk

Draft completed with my AI (19 Dec 2026). The sketch is the founder's shape: one core, two faces,
three records, four layers.

## The four layers (what we own)

```
Channels            Claude  ChatGPT  WhatsApp   signed links  email  API  schedules
───────────────────────────── ownership line ─────────────────────────────
Face 1  the worker: conversations, approvals, Workflow hand-off      [slice]
Face 2  the MCP server: the same tools, resources, one prompt        [slice]
Core    one tool registry · tenant module · role table · KSoR rules  [slice]
        SSoR case files · DSoR door + adapters · ask_books · money
Trust   session → caller · forced RLS · audit/decisions · evidence   [slice]
Data    Neon (records) · Durable Objects · Workflows · R2 (receipts) [slice: Neon; later: DO/Workflows/R2]
```

## Mapping onto the book's six layers

| Book layer | Verb | In Ledger Desk | Slice or later (step) |
| --- | --- | --- | --- |
| Channels | connect | Claude and ChatGPT (MCP), WhatsApp, signed links, the API, schedules | MCP: slice (21); WhatsApp: slice code (20); links: slice (18) |
| Runtime | executes | The worker conversation (one DO per conversation) and the MonthlyClose Workflow | Slice in code (18, 19); real Durable Objects/Workflows at deploy |
| Memory | remembers, never decides | Conversation state, case file summaries; it never authorizes | Slice (18, 19) |
| KSoR | knows | `venture/ksor/` - the approved rules only, with document and version | Slice: the reader is wired; no rule is approved yet |
| SSoR | tracks | The case file per matter: matters + append-only records, origins, two times | Slice (19) |
| DSoR | acts | The door: identity, authority re-checked, rules, approval, idempotency, decision, intent, port, evidence | Slice (18); a second adapter later (45) |

## The three records, named

- **KSoR:** `venture/ksor/` holds 20 rules. The slice uses none yet (all are drafts, admitted = 0). The
  worker must cite a document and version when it uses one; until then its decisions say
  `ksorVersions: []`.
- **SSoR:** one case file per shop-month (`matter`), holding episodes, claims and decisions; each with an
  origin the server assigns and two times; corrections supersede; decisions are recorded before the action
  with the KSoR versions relied on.
- **DSoR:** the port `LedgerPort` (list accounts, list transactions, post entries with a key, attach a
  document, close a period), the pipeline in `src/dsor/door.ts`, and adapters: `fake` (tests) and
  `native-neon` (our own records). A customer on QuickBooks or Xero later gets another adapter behind
  the same port (step 45), chosen per company from its settings.

## Rules that hold in every session

- No tool, route or prompt takes a company or user ID. The tenant module sets it.
- No tool touches the customer's records except through the door's port.
- No side effect without a saved idempotency key, and an approval where a rule demands one.
- No draft KSoR rule reaches the worker.
- Memory points; it never decides.

## What is later, and where it is built

- Real Durable Objects, Workflows, Queues, R2 and Better Auth on Cloudflare (deploy; NEEDS HUMAN).
- MCP Apps screens and long work in the chat (22, 23), generative UI (38), skills over MCP (39).
- A second DSoR adapter for QuickBooks/Xero (45), pgvector search (32), the privacy filter (31).
