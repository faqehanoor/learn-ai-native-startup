# Step 39: Skills over MCP

**Done when (drafted with my AI; confirm it is yours):** the connector serves a shared skill and each company's own skills from Neon under the tenant wall, approved versions only, cached privately per company and person, with the owner deciding who may connect; a draft never reaches anyone; and company A's skill is never listed or served to company B.

## What was done (with my AI, 21 Dec 2026)

- `src/skills/`:
  - `types.ts`: the skill version schema (name, description, body, draft/approved, approver), the connection policy, and the private-cache key.
  - `store.ts`: the store contract and a memory version (shared rows have no company; company rows carry it).
  - `neon-store.ts`: `shared_skills` (read-only to the worker), `company_skills` and `skill_connection_policies` under forced RLS, in the tenant transaction.
  - `service.ts`: list/get approved only, private cache with a per-company generation cleared on approval, owner approval, owner-set connection rules, and `canConnect` at sign-in.
  - `company-skill.ts`: a company's skill built from its chart of accounts, approval limit and owner's rules.
- `migrations/0009_skills.sql`: the three tables, forced RLS, least grants and the revoke of Neon's automatic grant. **Applied on the Neon dev branch (owner) on 21 Dec 2026.**
- The `list_skills` and `get_skill` tools in `src/tools/registry.ts` (read-only, `read_books`), so the worker and the MCP server both get them.
- `docs/skills-over-mcp.md`: what is served, who approves, versions, private caching, who may connect, what works where.

## Test results (21 Dec 2026)

- `test/skills` (2 files): **10 passed**. Cross-company listing and serving, drafts never served, a private cache that never gives B A's answer, approval clearing the cache and being audited, owner-only approval, connection rules (default owner-only, roles, named people), the company skill built from settings, and the tool wiring (no company id accepted).
- `test/skills/skills-neon.integration.test.ts` on the real Neon dev branch (assertions as `ledger_worker`): **3 passed** - A sees its own skill and the shared one but never B's, connection policies stay per company, and the worker cannot write the shared skills table.
- `tsc --noEmit` for the skills code: clean (a reported error at the time was in another step's file).

## What is not proven yet

- **The real MCP extension:** the app-facing Skills over MCP transport is not built; the two tools are the standard-MCP fallback. The client support matrix was not read here, so no app's support is claimed.
- **A real app test and `skills.png`:** needs the founder's Claude/ChatGPT accounts.
- **The shared skill's expert approval** and the KSoR document/version it encodes: the expert's act.

## NEEDS HUMAN (exactly what I must do)

1. The expert approves the shared skill; each company's owner approves its skill.
2. Test in a real AI app, record what it supported, save `skills.png`.
3. Review the applied `0009_skills.sql` before deploying.
4. Answer the ten practice questions on my own and write three reflection lines.
5. Commit, tag `step-39-done`, push.

## Practice questions

PENDING (mine): answer all ten on my own first, then record the score and the domains I missed.

## Reflection

PENDING (mine, three lines in my own words): what I learned; what was hard and how I got past it; what I will learn next on my own.
