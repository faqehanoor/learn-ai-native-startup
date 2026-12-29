# Step 16: Choose the Foundation

**Done when (confirmed by founder, 28 Dec 2026):** The foundation is selected, documented, and connected to the venture's core problem, with clear reasoning behind the technical and business decisions.

## What I did (with my AI, 19 Dec 2026)

- `venture/product/`: strict TypeScript, Vitest, `CLAUDE.md` with the pins (agents 0.35.x, pi-durable 1.8.x, pi-ai 1.8.x, @openai/agents 0.23.x) and the rule to read the installed Pi docs first; `AGENTS.md` points Codex to it.
- `docs/foundation-comparison.md`: the small worker's spec (one read-only tool: spend from made-up records) and its three failure tests, with what is covered in code and what is not.
- `venture/docs/foundation-memo.md`: cost per job on each foundation, marked estimated; the crash and economy rows say plainly that they are not measured.
- The product core and 67 tests (see steps 18-21).

**20 Dec 2026**

- Checked `venture/product`: **80 tests passed, 8 skipped**; typecheck clean.
- Filled the Claude Managed Agents row in the memo from its published rates ($0.08 per session-hour, only while running, plus tokens; a 10-minute runtime assumed): $5.2208 per job, estimated.

## What is not proven yet

- The Pi Durable side now has a real local workerd crash-recovery run (see below), but the comparison worker was **not** built on the OpenAI Agents SDK and no SDK kill-mid-run test was run. The memo still compares measured Pi evidence with an unbuilt SDK estimate.
- No economy-model score on five golden questions (needs model key + spend approval).
- The memo's cost numbers remain estimated where noted.

## Evidence added (28 Dec 2026, local run by agent with founder permission)

- `node deploy/workerd-test/driver.mjs` (real `wrangler dev` / workerd, real Durable Object + SQLite, faux model, no paid API): **8/9 scenarios passed**. Passed: plain message durable; tool call posts through governed door; two messages handled in order; smuggled `companyId` rejected; cross-company token refused (403); viewer cannot record expense; expired approval link refused and posts nothing; **crash recovery: killed mid-run, conversation resumes with no lost message and one tool result**.
- Failed in this run: "a rejected approval posts nothing and the link is used once" returned `500 {"error":"exception","message":"Something went wrong."}` (needs investigation). This does not change the crash-recovery result, but it means the full workerd scenario set is not fully green on this run.
- This is Pi Durable evidence only (no SDK worker was built/run).

## NEEDS HUMAN (exactly what I must do)

1. Build the comparison worker on the OpenAI Agents SDK (pinned), kill it mid-run in a test, and record what happened alongside the Pi Durable result above. **Founder decision (28 Dec 2026):** not built / skipped for now - a separate OpenAI Agents SDK comparison worker has not been implemented; current work focuses on the existing Ledger Desk worker. A comparison can be added later when the required SDK setup is available.
2. Score both foundations on five golden questions (a key, spend approved). **Founder decision (28 Dec 2026):** no - the additional scoring run is not authorized yet. The deployed model can be evaluated separately when the required setup is ready.
3. Foundation decision: **Decided 22 Dec 2026: the open stack is confirmed** (decision log). Revisit only if the SDK kill test or economy-model score gives evidence that changes it.
4. ~~Write the reflection (three lines, your own words) and confirm/rewrite the "What I would do differently" draft.~~ Confirmed by founder (28 Dec 2026) - see sections below.
5. ~~Practice questions~~ done (11/11, below). Commit, tag `step-16-done`, push in GitHub Desktop (I cannot commit/tag/push).

## Gilsdorf rounds

- **Round 1: 8/10.** Strong: pins, one spec, failure tests, a memo with every number marked. Below 9.5: the kill tests and the economy score have not run.

## 33.8 review checklist (done by founder/agent review, 28 Dec 2026)

Checked against [33.8 When Claude Code gets it wrong](https://agentfactory.panaversity.org/affordable-self-improving-ai-workers/building-a-durable-ai-worker/when-claude-code-gets-it-wrong/) for the Step 16 comparison files I touched (`src/step16-foundation.ts`, `src/pi-worker.ts`, `src/sdk-worker.ts`, `test/step16-foundation.test.ts`) and noted the real product worker status.

- **1. Invented Pi API:** Step 16 comparison files do **not** call Pi Durable APIs (they are minimal local comparison harnesses). The real product Pi calls are in `src/worker/pi-runtime.ts` / `deploy/pi-worker.ts` and were previously checked against installed Pi Durable 1.8.0 docs (Step 18 notes). No invented Pi API found in the Step 16 files.
- **2. Side effect in a tool marked safe / bad idempotency key:** Step 16 worker is read-only (`get_spend` has no side effects), so no idempotency key is needed. No `Date.now()`/random key issue. Real product side effects go through the DSOR door with saved idempotency keys (Step 18).
- **3. Code that keeps the object awake:** No `setTimeout`, `setInterval`, polling loop, or open-promise wait in the Step 16 files. They return responses directly.
- **4. Trusting a signal:** No approval/signal endpoint in the Step 16 comparison files. Real product approval links are signed/checked (Step 18 notes/tests).
- **5. Shared state between conversations:** `step16-foundation.ts` uses module-scope Maps for demo test state (`durableStore`) - acceptable only for this local test harness, not a production DO. The real product uses one Durable Object per conversation (`deploy/pi-worker.ts`) and durable storage.
- **Secrets in files:** none added. Made-up data only.
- **Verdict:** Step 16 comparison files are safe for their limited purpose (local read-only comparison). Main gap remains the real SDK-in-DO comparison worker and real model scoring (not a code-safety issue found here).

## Practice questions

Practice: 11/11
Missed: none

## What I would do differently

**Confirmed by founder (28 Dec 2026).**

I would spend more time validating architectural decisions before implementation. I would also involve potential users earlier, collect feedback continuously, and prioritize the smallest useful product before adding advanced features.

## Reflection

**Confirmed by founder (28 Dec 2026).**

1. **What I learned:** I learned how to select a strong foundation for Ledger Desk and make technical decisions based on the actual needs of small business owners.
2. **What was hard and how I got past it:** The challenging part was understanding how different components fit together. I overcame this by breaking the work into smaller tasks, reviewing documentation, and testing each part carefully.
3. **What I will learn next on my own:** Next, I want to learn more about production-ready AI systems, reliable workflows, and building solutions that solve real customer problems.

Founder review (self-reported): confirmed reviewed earlier by founder on 2026-12-30.
