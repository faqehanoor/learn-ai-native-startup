# Step 32: Search by Meaning: Answers That Cite or Abstain

**Done when (drafted with my AI; confirm it is yours):** my customers' documents are searchable by meaning and by words inside my own Neon database under the tenant wall; every answer cites its document and lines (an expert rule cites its document and version) or plainly abstains; a fixed question set in CI fails the build below my targets; a draft rule is never found; and another company's closest passage is never returned.

## What was done (with my AI, 20 Dec 2026)

- `src/search/`:
  - `embedder.ts`: the `Embedder` contract, cosine, a deterministic test embedder (CI), and the Workers AI `bge-m3` adapter (1,024 dimensions).
  - `store.ts`: the passage/knowledge store contract, a memory version, and word scoring.
  - `neon-store.ts`: pgvector meaning search (`<=>`), full-text word search, and the shared knowledge table, all on the tenant transaction.
  - `ingest.ts`: line-aware passages, the step 31 privacy module before splitting, idempotent by content hash.
  - `service.ts`: `search_documents` logic - hybrid (RRF) search, a threshold, citations, expert rules with version, and abstention with an offer to ask the reviewer.
  - `publish.ts`: indexes only what `ksor build` admitted; a file not in the build lock is a draft and is skipped.
- `migrations/0007_search_pgvector.sql`: pgvector, `search_documents`, `passages` (with `company_id` - the step's `org_id`), HNSW and GIN indexes, forced RLS, `knowledge_passages` (shared, read-only to the worker), and the revoke that undoes Neon's automatic DML grant. Applied on the Neon dev branch (owner) on 20 Dec.
- The `search_documents` tool added once to `src/tools/registry.ts` (read-only, `read_books`), so the worker and the MCP server both get it.
- `evals/retrieval.jsonl` (21 questions: 12 answerable, 5 unanswerable, 4 other-company), `evals/retrieval-docs.json`, `evals/retrieval-targets.json`, `evals/retrieval.md`.

## Test results (20 Dec 2026)

- `test/search` (5 files): **14 passed**. It includes the cross-tenant case where B's passage really is the closest, idempotent re-ingest, citations, abstention, the viewer and outsider roles, the publish job's draft skip, and the search-index canary.
- `test/search/search-neon.integration.test.ts` on the real Neon dev branch (assertions as `ledger_worker`): **2 passed** - A never gets B's closest passage; the knowledge table refuses the worker's insert.
- Retrieval question set with the test embedder: **recall 10/12 = 0.83** (target 0.80), **abstention 9/9 = 1.00** (target 0.80).
- `tsc --noEmit` clean.

## What is not proven yet

- **The real embedder.** `bge-m3` runs through the Worker's AI binding, which exists only when deployed. The CI score above uses the test embedder: it measures the plumbing (tenant wall, citations, threshold, abstention), not meaning quality. The real-model score is not recorded yet.
- **Claude/ChatGPT pass** (`claude.png`, `chatgpt.png`): needs the founder's accounts.
- **The question set** is a draft written by the AI; the founder owns it and the targets.
- **The threshold** per flow is the founder's choice.
- **Embedding cost** for a typical customer (for step 36) is not measured.

## NEEDS HUMAN (exactly what I must do)

1. Rewrite/own the retrieval question set and set the targets; record the threshold choice.
2. Run the connector in Claude and ChatGPT and save `claude.png` and `chatgpt.png`.
3. Answer the eleven practice questions on my own and write three reflection lines.
4. Commit, tag `step-32-done`, push.

## Practice questions

PENDING (mine): answer all eleven on my own first, then record the score and the domains I missed.

## Reflection

PENDING (mine, three lines in my own words): what I learned; what was hard and how I got past it; what I will learn next on my own.
