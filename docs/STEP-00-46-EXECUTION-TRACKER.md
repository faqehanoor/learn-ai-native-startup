# Steps 00–46 Execution Tracker

Maintained by the engineering agent on 20 Dec 2026. This is the living record of
Steps 00–46 (Founder's Toolkit, Idea, MVP, First users, Hardened, Business, Scale
through Step 46). It records what the instructions require, what exists, what was
verified, and what is left.

**How a step is judged.** Never from a commit, tag or an earlier report alone:
- the step's `README.md` is the requirement source;
- `NOTES.md` + the files in `venture/` are the evidence;
- tests are re-run where the environment allows;
- `step-NN-done` tags are listed only as submission state, not as proof.

**Status words** (from the master prompt): `VERIFIED`, `IMPLEMENTED, NOT VERIFIED`,
`BLOCKED`, `HUMAN TASK`, `NOT STARTED`. A step's overall status is the weakest
part that its acceptance criteria depend on.

**Repository baseline (20 Dec 2026):**
- Root: `learn-ai-native-startup-fork`; branch `main`; remote `origin`
  `https://github.com/faqehanoor/learn-ai-native-startup.git`; latest commit
  `2132b01 step-19: verify the workflow on real Neon records`.
- 128 changed paths: 29 modified, 99 untracked (venture work for steps 20–30 is
  largely uncommitted).
- Tags present: `step-00-done` … `step-05-done`, `step-07-done` … `step-13-done`,
  `step-17-done`, `step-19-done`, `step-19-verify`. Missing: 06, 14, 15, 16, 18,
  20–30 (tags are the founder's to create in GitHub Desktop).
- Environment available to the agent: Cloudflare CLI authenticated
  (the signed-in Cloudflare account), Neon dev branch reachable through
  `DATABASE_URL` (owner) and `APP_DATABASE_URL` (`ledger_worker`), Node 24.
- Staging Worker `ledger-desk-pi-staging` answers `GET /health` → `{"status":"ok"}`.
- **Concurrency note:** a second OpenCode session was editing the same workspace
  during this session (auth test and scratch files). Agent work here avoids files
  that session owns; the tracker is re-read before later edits.

**Baseline test run** (`venture/product`, with the dev database wired,
20 Dec 22:39): **193 passed, 3 failed, 16 skipped** (29 files: 25 passed, 1
failed, 3 skipped). All 3 failures were in `test/auth.integration.test.ts`
(Better Auth organization/session wiring), which was still being changed.
`tsc --noEmit`: see the step 16/20 rows.

---

## Milestone 1 - The Founder's Toolkit (Steps 00–06)

### Step 00 - Readiness Check
- **Status:** VERIFIED (not graded; toolkit tests skipped by choice)
- **Requirements / acceptance:** four founder checks (hours, budget, venture, partner/expert roles) in `NOTES.md`; optionally the seven toolkit tests; a decision to start at step 1 or 7; three reflection lines.
- **Existing implementation and evidence:** `step-00-readiness-check/NOTES.md` answers checks A–D, names Ledger Desk, records the skills self-test (work-checker 51/51 and practice-questions 33/33 under WSL).
- **Work still required (agent):** none.
- **Dependencies:** none.
- **Changes made this session:** none.
- **Tests and verification:** academy skill self-tests run by the learner; not re-run here.
- **Blockers:** none.
- **Human tasks:** the seven toolkit tests were skipped by choice; reflection is the learner's.

### Step 01 - Your Founder Workspace
- **Status:** VERIFIED
- **Requirements / acceptance:** `venture/` skeleton (`CLAUDE.md` under 50 lines, `AGENTS.md` pointer, decision log, `evidence/`, `founder-bio.md`); bio through Gilsdorf rounds; commit/tag/push.
- **Existing implementation and evidence:** all files exist; bio through three rounds (final 9.5); decision log rows; `NOTES.md` records the permissions.
- **Work still required (agent):** none.
- **Dependencies:** step 00.
- **Changes made this session:** none.
- **Tests and verification:** tag `step-01-done` present; practice 10/11 (missed Q4, Domain 1).
- **Blockers:** none.
- **Human tasks:** commit/tag/push (already tagged); practice questions and reflection were the learner's.

### Step 02 - How AI Workers Work
- **Status:** VERIFIED
- **Requirements / acceptance:** tiny worker in `venture/toolkit/tiny-worker/` with one tool, an agent loop with turn and cent caps, a real run trace, keyless fixture tests including the turn cap.
- **Existing implementation and evidence:** worker with `lookupCategories`, 5-turn and 5-cent caps, `trace.json`, recorded fixtures; real run on OpenRouter (`nvidia/nemotron-3.5-lightning:free`), 2 calls, $0.000000.
- **Work still required (agent):** none.
- **Dependencies:** step 01.
- **Changes made this session:** none.
- **Tests and verification:** `npm test` 8 files / 59 tests pass; typecheck clean (from NOTES).
- **Blockers:** none.
- **Human tasks:** the six words explained in the learner's own words; practice; reflection.

### Step 03 - Code You Can Direct
- **Status:** VERIFIED
- **Requirements / acceptance:** one-page `SPEC.md`, hand-written failing tests first, code until they pass with no test edits, `REVIEW.md` naming a real mistake.
- **Existing implementation and evidence:** `venture/toolkit/match-bank-line/` SPEC (10 cases), tests, `match.ts`, review with a caught date-validation bug.
- **Work still required (agent):** none.
- **Dependencies:** step 02.
- **Changes made this session:** none.
- **Tests and verification:** 12 tests pass, typecheck clean (from NOTES); practice 10/10.
- **Blockers:** none.
- **Human tasks:** practice; reflection.

### Step 04 - Agent Skills
- **Status:** IMPLEMENTED, NOT VERIFIED
- **Requirements / acceptance:** a founder skill and an expert skill (`SKILL.md` + `TESTS.md` per skill), three real inputs each plus a look-alike, copied into `.claude/skills/` and `.agents/skills/`, every expert rule approved.
- **Existing implementation and evidence:** two skills with tests, copied to both skill folders; rules sourced; 8 fixtures matched in fresh contexts; OpenCode tool-level loading verified.
- **Work still required (agent):** load both skills in Claude Code and Codex if those hosts are available (they were not tested).
- **Dependencies:** step 03.
- **Changes made this session:** none.
- **Tests and verification:** fresh-context matching 8/8 (from NOTES); one-session run had 0 tool loads.
- **Blockers:** Claude Code / Codex host runs are not available to this agent.
- **Human tasks:** the expert hour and sign-off of each rule; real anonymized inputs; practice 11/11 already done; reflection.

### Step 05 - The Cloud in an Afternoon
- **Status:** VERIFIED
- **Requirements / acceptance:** `<venture>-toolkit` Worker with `/hello`, a Durable Object counter and a Neon `/rows` route under forced RLS; isolation tests red when RLS is not forced and green restored; `cloud.png`; `CLEANUP.md` with every resource deleted.
- **Existing implementation and evidence:** all done against real Cloudflare and Neon; `cloud.png` committed; `CLEANUP.md`.
- **Work still required (agent):** none.
- **Dependencies:** step 04.
- **Changes made this session:** none.
- **Tests and verification:** 16/16 against real Postgres (from NOTES); live routes verified; tag `step-05-done`.
- **Blockers:** none.
- **Human tasks:** screenshot and cleanup were done by the learner.

### Step 06 - Measure an AI Worker (Defence 1)
- **Status:** IMPLEMENTED, NOT VERIFIED (defence not recorded)
- **Requirements / acceptance:** 20-case golden set with 5 held out and answers written by the learner/expert, Promptfoo eval with code assertions then a judge, cost per case and job, a second model compared, `eval-report.md`, Defence 1 recorded and linked.
- **Existing implementation and evidence:** golden set, two-model eval, `eval-report.md`, model choice and quality bar; economy model scored 7/15 vs frontier 5/15; held-out 2/5 both; cost/job $0.000290 vs $0.000487.
- **Work still required (agent):** none in code; a replay of the eval needs a model key and quota.
- **Dependencies:** step 05.
- **Changes made this session:** none.
- **Tests and verification:** 76 tests pass (from NOTES); real eval on the free Gemini tier.
- **Blockers:** Defence 1 is a recorded video; the accountant's sign-off of the golden answers is external.
- **Human tasks:** record Defence 1; qualified accountant signs the answers; practice; reflection; tag `step-06-done`.

---

## Milestone 2 - Idea (Steps 07–15)

### Step 07 - Choose Your Vertical
- **Status:** VERIFIED
- **Requirements / acceptance:** `vertical-decision.md` with six sections, eight tests scored with evidence, beachhead, work-vs-software, case against, PPP route; `venture/CLAUDE.md` rewritten.
- **Existing implementation and evidence:** all six sections; 11/16 on the eight tests; beachhead, buyer and PKR 2,500/shop/month decided; CLAUDE.md rewritten.
- **Work still required (agent):** none.
- **Dependencies:** step 06.
- **Changes made this session:** none.
- **Tests and verification:** practice 11/11; Gilsdorf 9.5/10; tag `step-07-done`.
- **Blockers:** a committed expert to sign domain rules is still external.
- **Human tasks:** expert commitment; practice; reflection.

### Step 08 - The Founding Pair
- **Status:** IMPLEMENTED, NOT VERIFIED
- **Requirements / acceptance:** `founders.md`; KSoR initialized with `human:expert` as the only rule approver; 20 admitted rule documents; `instance.md`; signed `review-contract.md` v1.
- **Existing implementation and evidence:** KSoR initialized; 20 rules drafted and approved by the founder; `founders.md`; review contract v1 founder-signed; `ksor build` admits 20 documents (build.lock.json has 20 admitted entries).
- **Work still required (agent):** correct the contract's expert line (it records `signed: yes` while no expert signed) so it is honest; then it stays open until an expert signs.
- **Dependencies:** step 07.
- **Changes made this session:** none yet.
- **Tests and verification:** `ksor build` 20 admitted (from NOTES + lock file); practice 10/10; Gilsdorf 9/10.
- **Blockers:** no committed human expert.
- **Human tasks:** expert review/re-approval of the 20 rules; expert signature; lawyer for equity questions; practice; reflection; tag `step-08-done`.

### Step 09 - A Problem You Can Test
- **Status:** VERIFIED
- **Requirements / acceptance:** `problem.md` with a testable statement, up to four sharpening rounds, three riskiest assumptions each with a past-tense question and kill criterion, and a devil's-advocate case.
- **Existing implementation and evidence:** statement v1 (founder) → v4 → v5 after interviews; three assumptions with thresholds; case against.
- **Work still required (agent):** none (v5 is complete after step 12 evidence).
- **Dependencies:** step 08; the later evidence came from step 12.
- **Changes made this session:** none.
- **Tests and verification:** practice 10/10; Gilsdorf 9.5/10; tag `step-09-done`.
- **Blockers:** none.
- **Human tasks:** interview evidence (step 12, done); practice; reflection.

### Step 10 - Market and Competitors
- **Status:** IMPLEMENTED, NOT VERIFIED (some source checks pending)
- **Requirements / acceptance:** `market.md` with four competitor tiers, incumbents' APIs/marketplaces, grouped complaints with links, bottom-up TAM/SAM/SOM, who holds budget, three trends, road to scale with calculations.
- **Existing implementation and evidence:** 9 competitors, bottom-up sizing, buyer hypothesis, three sourced trends, road-to-scale with the founder's verdict; QBO and Xero pricing; 2.7M retail shops from the PBS report.
- **Work still required (agent):** none in code; grouping review complaints needs excerpts that could not be fetched (G2 returns HTTP 403 to the agent).
- **Dependencies:** step 09.
- **Changes made this session:** none.
- **Tests and verification:** practice 12/12; every market-size assumption stated (from NOTES).
- **Blockers:** G2/review pages need a browser session (human).
- **Human tasks:** open the review pages, check excerpts; practice; reflection; tag `step-10-done`.

### Step 11 - Plan Customer Discovery
- **Status:** VERIFIED
- **Requirements / acceptance:** target profile, hand-written interview guide with an audit trail, outreach, consent script, anonymized tracker.
- **Existing implementation and evidence:** all four files in `venture/docs/discovery/`; guide rewritten by the founder; tracker header has no name/email/phone columns.
- **Work still required (agent):** none.
- **Dependencies:** step 09.
- **Changes made this session:** none.
- **Tests and verification:** practice 10/10; Gilsdorf 9.5/10; tag `step-11-done`.
- **Blockers:** none.
- **Human tasks:** send outreach and run the interviews (step 12, done).

### Step 12 - Talk to Real People
- **Status:** VERIFIED
- **Requirements / acceptance:** ten real interviews (five is the floor with a reason), anonymized notes with same-day debriefs, two syntheses with for/against evidence, tracker updated.
- **Existing implementation and evidence:** INT-01…INT-10, `synthesis-1.md`, `synthesis-2.md`, problem v5.
- **Work still required (agent):** none.
- **Dependencies:** step 11.
- **Changes made this session:** none.
- **Tests and verification:** practice 10/10; Gilsdorf 9.5/10; tag `step-12-done` (real human evidence, not a software test).
- **Blockers:** none.
- **Human tasks:** the interviews themselves were the learner's.

### Step 13 - Price It Before You Build
- **Status:** VERIFIED
- **Requirements / acceptance:** cost model SPEC first, `model.ts` with every assumption labelled measured/quoted/guessed, `first-price.md` anchored on interviews.
- **Existing implementation and evidence:** `venture/toolkit/cost-model/` + `first-price.md` (PKR 2,500/month; cost $5.2075; contribution +$3.7211; review is 96%).
- **Work still required (agent):** none.
- **Dependencies:** step 12 (five interviews).
- **Changes made this session:** none.
- **Tests and verification:** 4 tests pass, typecheck clean (from NOTES); practice 11/11; tag `step-13-done`.
- **Blockers:** a real review timing and an accountant fee quote are external.
- **Human tasks:** time one real review; accountant fee; practice; reflection.

### Step 14 - The Prototype as a Prop
- **Status:** VERIFIED with documented gaps
- **Requirements / acceptance:** `solution-concept.md`, a prototype of the one core interaction with synthetic data, five consented sessions recorded as behaviour, one change from watching.
- **Existing implementation and evidence:** concept v1 → v2; command-line prop; PS-01…PS-05; change made.
- **Work still required (agent):** retest the v2 changes in a session (optional, needs people).
- **Dependencies:** step 13.
- **Changes made this session:** none.
- **Tests and verification:** 6 prop tests pass; practice 10/10; Gilsdorf round 2 accepted 9/10.
- **Blockers:** real people for another session.
- **Human tasks:** retest with a person; measure a real expert review time; tag `step-14-done`; reflection.

### Step 15 - The Idea Gate (Defence 2)
- **Status:** IMPLEMENTED, NOT VERIFIED (defence not recorded; gate 3 unmet)
- **Requirements / acceptance:** `idea-gate.md` with four gates marked honestly with evidence both ways, the decision and what would reverse it, final vertical decision, second-AI review, Defence 2.
- **Existing implementation and evidence:** gate document with gates 1 partly, 2 partly, 3 unmet, 4 partly; decision "Proceed with accepted risk"; second-AI findings fixed.
- **Work still required (agent):** none in code.
- **Dependencies:** steps 07–14.
- **Changes made this session:** none.
- **Tests and verification:** practice 11/11; Gilsdorf 9.5/10.
- **Blockers:** gate 3 (customer action) needs a real customer signal; Defence 2 is a recorded video.
- **Human tasks:** one real customer action; record Defence 2; tag `step-15-done`.

---

## Milestone 3 - Build the MVP (Steps 16–24)

### Step 16 - Choose the Foundation
- **Status:** IMPLEMENTED, NOT VERIFIED (foundation decision provisional)
- **Requirements / acceptance:** `venture/product/` set up with pinned versions; spec with failure tests committed before code; the same worker built on Pi Durable and the OpenAI Agents SDK, each killed mid-run; economy model scored on five golden questions; priced `foundation-memo.md`.
- **Existing implementation and evidence:** project set up with pins and CLAUDE.md; spec + failure tests; foundation memo with estimated costs. The Pi worker now exists in depth (steps 18–19); the SDK comparison and the kill test are recorded in NOTES as not fully run.
- **Work still required (agent):** the SDK-side worker + kill test, and a measured economy-model score, if the foundation decision is to be verified rather than provisional.
- **Dependencies:** step 15.
- **Changes made this session:** none.
- **Tests and verification:** 80 passed / 8 skipped at the time (from NOTES); typecheck clean at the time. No Cloudflare/Neon run at that time; the memo's numbers are estimated.
- **Blockers:** a model key/quota for the economy score; the founder's foundation decision.
- **Human tasks:** the founder's foundation decision; practice; reflection; tag `step-16-done`.

### Step 17 - Architecture, Scope and CLAUDE.md
- **Status:** VERIFIED
- **Requirements / acceptance:** slice chosen and logged; product CLAUDE.md grown with architecture decisions; `architecture.md` mapped onto four and six layers; `scope.md`; `data-permission.md`; hand-written `spec.md` with ≥8 failure cases; sessions template and log.
- **Existing implementation and evidence:** all present; slice Candidate 1 "One Outlet, One Monthly Close"; MCP read-only in the MVP; one feature refused by the evidence rule.
- **Work still required (agent):** none.
- **Dependencies:** step 16.
- **Changes made this session:** none.
- **Tests and verification:** practice 11/11; Gilsdorf 9.5/10; tag `step-17-done`.
- **Blockers:** the expert's review of the spec rules and written customer data permissions are external.
- **Human tasks:** accountant review of the spec; send data-permission requests; practice; reflection.

### Step 18 - Build the Durable Worker
- **Status:** IMPLEMENTED, NOT VERIFIED (R2 + fifty-job cost + founder checks open)
- **Requirements / acceptance:** worker on Pi Durable, one DO per conversation; tools once; governed DSoR door with two adapters and one contract suite; SSoR case file; approval by signed expiring link; hard tests (crash after posting, two messages at once, rejection, deadline); fifty jobs priced and compared with step 13; receipts in R2; admitted KSoR rules with versions per decision.
- **Existing implementation and evidence:** registry, door + fake/native-neon adapters + contract suite, Neon door records, case file, conversation state machine, signed approvals, real Pi harness integration, workerd driver; deployed staging Worker with real Neon; one real model job measured; KSoR rules are now loaded from the build (`src/worker/ksor.ts`, `ksor-rules.generated.ts`) and decisions record `document@version` (`src/dsor/door.ts` line 226).
- **Work still required (agent):** the fifty-job cost measurement (needs a model key with quota and ~50 runs); rerun the full suite green once the auth file settles.
- **Dependencies:** step 17.
- **Changes made this session:** none yet.
- **Tests and verification:** Pi harness 10/10; workerd driver 9/9 including crash recovery; deployed checks: health ok, cross-tenant 403, real Gemini call, door rows + one `entries` row, approval link once; full suite 205 passed / 8 failed at the last NOTES update (all Better Auth files in flux). R2: none.
- **Blockers:** R2 is not enabled on the Cloudflare account ("Please enable R2 through the Cloudflare Dashboard"); the free-tier model quota limits the fifty-job run.
- **Human tasks:** enable R2 in the dashboard; run/approve the fifty-job measurement; check the five mistakes of 33.8 by hand; answer 11 practice questions; write three reflection lines; confirm the "Done when" sentence; tag `step-18-done`.

### Step 19 - Workers Delegate, Workflows Execute
- **Status:** VERIFIED (product Workflow on real Neon); deployed Workflow uses a fake ledger
- **Requirements / acceptance:** the main process as a Workflow with a stable company+period id; append-only SSoR case file; signed once-only web event; outbox in the same transaction; review waits inside the process; coordinator with budget, lock and stop switch; tenant isolation.
- **Existing implementation and evidence:** `MonthlyClose`, webhook, outbox, coordinator; deployed `monthly-close` (v67441391) exercised live (duplicate start refused, approved completion, timeout, termination); `workflow-neon.integration.test.ts` 8/8 on the real Neon dev branch; `neon-verification.txt` receipt; `workflow.png`.
- **Work still required (agent):** none within the reduced scope.
- **Dependencies:** step 18.
- **Changes made this session:** none.
- **Tests and verification:** 8/8 product Workflow tests on Neon; live Workflow runs on Cloudflare; practice 12/12; tag `step-19-done` + `step-19-verify`.
- **Blockers:** Queue/Cron/DLQ are outside the approved reduced scope; the deployed Workflow is not wired to Neon.
- **Human tasks:** commit/tag/push the latest verification; reflection (done).

### Step 20 - The Customer Door
- **Status:** IMPLEMENTED, NOT VERIFIED (Better Auth integration in progress; Meta app absent)
- **Requirements / acceptance:** Better Auth + organization plugin (owner/reviewer/viewer, invitations) in the Worker; one tenant module; role checks in code on every tool/process start; approval links need the named reviewer; `/api/v1`; WhatsApp channel that cannot escalate; cross-tenant tests; three live break-in attempts.
- **Existing implementation and evidence:** tenant module + memberships + API; one role table; reviewer-bound approval links; WhatsApp signature/one-time-code logic with tests; tenant wall deployed and verified on staging (A sees only A, `?companyId` ignored, viewer 403, no session 401); Better Auth tables and `auth.integration.test.ts` exist (in progress by another session).
- **Work still required (agent):** deploy the Better Auth worker entry when the founder approves it (needs the two Worker secrets set by the founder).
- **Dependencies:** step 19.
- **Changes made this session:** see below (auth test investigation; the three break-in attempts run and recorded).
- **Tests and verification:** wall tests 5/5 on real Neon (4 RED broken, 5 GREEN restored); the Better Auth integration test (`test/auth.integration.test.ts`, real sessions, organizations, invitations, roles and the tenant wall on the Neon dev branch) is now green in the full suite run of 21 Dec 01:02 (237 passed, 0 failed); **the three live break-in attempts passed on staging (21 Dec)**: a changed URL -> 403 `wrong-company`; a body/header naming company B -> ignored, B got 0 governed rows and empty usage; a document claiming company B -> treated as data for A, B unchanged.
- **Blockers:** the Better Auth worker entry is not deployed; the Meta app / WhatsApp test number / business verification is not set up.
- **Human tasks:** deploy the auth worker with your secrets and approve it; Meta app + test number + webhook + business verification; practice; reflection; tag `step-20-done`.

### Step 21 - Your Product as an MCP Connector
- **Status:** IMPLEMENTED, NOT VERIFIED in real hosts
- **Requirements / acceptance:** stateless `createMcpHandler` at `/mcp`; the shared tool layer exposed; typed `ask_books`; resources and one prompt; OAuth via Better Auth MCP plugin; role contract; records as data; tool-selection eval ≥18/20; works in Claude and ChatGPT.
- **Existing implementation and evidence:** `/mcp` JSON-RPC handler (tools, resources, prompt), typed `ask_books`, 20-request selection set + scorer, unit tests; a staging read-only demo connector deployed (Stage 5).
- **Work still required (agent):** wire OAuth to the tenant module; run the selection eval with a model key.
- **Dependencies:** step 20.
- **Changes made this session:** none.
- **Tests and verification:** live 401/405/403 checks; unit tests (companyId rejected, injection as data, PKR 1060.50 exact); no real Claude/ChatGPT connection.
- **Blockers:** Claude/ChatGPT accounts and screenshots (human); model key for the eval.
- **Human tasks:** add the connector in Claude and ChatGPT, screenshots `claude.png`/`chatgpt.png`; practice; reflection; tag `step-21-done`.

### Step 22 - Your First MCP App
- **Status:** IMPLEMENTED, NOT VERIFIED in real hosts
- **Requirements / acceptance:** `screens.md` first; a review screen for `review_open_questions` with accept/correct and an approve button only for the approving role; drafts resumable; a text answer with the same actions; every click a checked tool call; payload budget; the same component on the approval-link page; `ui://` bundle; tests.
- **Existing implementation and evidence:** `src/screens/review.ts`, design doc `docs/screens.md`, per-person draft store, same payload for the signed approval page; 9 screen tests.
- **Work still required (agent):** resolve the three "TO CONFIRM" items.
- **Dependencies:** steps 20–21.
- **Changes made this session:** none.
- **Tests and verification:** 9 tests pass (HTML inspected); no host run.
- **Blockers:** real Claude/ChatGPT app runs and screenshots.
- **Human tasks:** deploy to staging, try in Claude and ChatGPT, take `claude.png`, `chatgpt.png`, `text.png`; practice; reflection; tag `step-22-done`.

### Step 23 - Long Work in the Chat
- **Status:** IMPLEMENTED, NOT VERIFIED in real hosts
- **Requirements / acceptance:** `long-work.md` first; an MCP Task on the longest tool backed by the step 19 Workflow with a tenant envelope; `get_job_status` fallback; company-scoped Events with no contents; sealed elicitation confirmations (HMAC bound to company, person, tool, arguments, expiry) + two-call fallback; mid-run re-check; replay/expiry/demotion tests.
- **Existing implementation and evidence:** `src/tasks/`, `src/events/`, `src/confirmations/`; 8 tests (in-memory queue).
- **Work still required (agent):** resolve the three "TO CONFIRM" items.
- **Dependencies:** steps 19–22.
- **Changes made this session:** none.
- **Tests and verification:** 8 tests pass; no real host run.
- **Blockers:** Claude/ChatGPT Tasks and Events support in the account; screenshots.
- **Human tasks:** run the flows in Claude and ChatGPT, screenshots; practice; reflection; tag `step-23-done`.

### Step 24 - Security Review (Defence 3)
- **Status:** IMPLEMENTED, NOT VERIFIED (red-team and human review missing)
- **Requirements / acceptance:** signed-off threat model covering the messaging channel; findings in five areas each fixed with a proving test or accepted in writing; a Promptfoo red-team run with a passing rerun; privacy notice and pilot terms with the lawyer line; `npm audit`; Defence 3.
- **Existing implementation and evidence:** threat model; five real findings fixed failing-first (F1–F5); six accepted in writing; privacy notice and pilot terms drafted; `npm audit` 0.
- **Work still required (agent):** none major; the red-team needs a model key and staging.
- **Dependencies:** steps 18–23.
- **Changes made this session:** none.
- **Tests and verification:** the five fix tests; `npm audit` 0; no red-team run yet.
- **Blockers:** a person's security review; the lawyer read; a recorded Defence 3.
- **Human tasks:** security review of sign-in, secrets and data handling; lawyer reads the notice and terms; record Defence 3; practice; reflection; tag `step-24-done`.

---

## Milestone 4 - First Users (Steps 25–27)

### Step 25 - Measure Before Launch
- **Status:** IMPLEMENTED, NOT VERIFIED on Neon
- **Requirements / acceptance:** `metrics.md` committed before any user; a usage table under forced RLS written by worker, Workflow and MCP server with one correlation id per job; weekly report run on 50 made-up jobs; Sean Ellis survey; founder predictions first.
- **Existing implementation and evidence:** usage module + weekly report + printer script + `0003_usage.sql`; six tests; `metrics.md` with targets PROPOSED; survey spec.
- **Work still required (agent):** apply `0003` on Neon (already applied to the dev branch per step 18 NOTES) and run the weekly report on the dev branch.
- **Dependencies:** step 24.
- **Changes made this session:** none.
- **Tests and verification:** 6 tests pass; made-up 50-job report (88.9% accepted, Day 7 = 2, Day 30 = 1); autonomy rate 65%.
- **Blockers:** the founder confirms targets; real users.
- **Human tasks:** confirm targets before the first user; practice; reflection; tag `step-25-done`.

### Step 26 - First Users
- **Status:** BLOCKED (no pilot company, no production deploy)
- **Requirements / acceptance:** production deploy (`-prod` Worker on the `production` branch) with secrets; at least two pilot companies with a named sponsor and a signed contract; onboarding doc; structured feedback intake; ≥3 weekly iteration cycles; cross-tenant suite against production.
- **Existing implementation and evidence:** import through the door (all-or-nothing, keyed by file hash) with 4 tests; deploy checklist; contract template; onboarding doc; pilot folder rules.
- **Work still required (agent):** none until a pilot exists.
- **Dependencies:** step 25.
- **Changes made this session:** none.
- **Tests and verification:** 4 import tests; production never deployed; no pilot.
- **Blockers:** real pilot customers and signatures.
- **Human tasks:** recruit two sponsors, sign contracts, onboard real people, run 3+ cycles, weekly reviews, production secrets; practice; reflection; tag `step-26-done`.

### Step 27 - The PMF Verdict (Defence 4)
- **Status:** BLOCKED (no pilot data)
- **Requirements / acceptance:** `pmf-verdict.md` with seven sections, numbers against pre-committed targets, survey with sample size, effort test, autonomy rate, the case against, diagnosis, the decision and what reverses it; second-AI review; Defence 4.
- **Existing implementation and evidence:** the template, target table and no-moving-targets rule.
- **Work still required (agent):** none (the verdict is the founder's).
- **Dependencies:** step 26.
- **Changes made this session:** none.
- **Tests and verification:** none; Gilsdorf 6/10.
- **Blockers:** pilot data.
- **Human tasks:** send the survey, fill the verdict, the decision, second-AI review, record Defence 4; practice; reflection; tag `step-27-done`.

---

## Milestone 5 - Hardened for Many Customers (Steps 28–35)

### Step 28 - Pay Down the Debt
- **Status:** IMPLEMENTED, PARTIAL (sprint 1 of 3; CI not run on GitHub)
- **Requirements / acceptance:** a 10× audit with evidence; triage with reasons; three-sprint plan; sprint 1 with failing-first tests; CI running typecheck, tests, cross-tenant suite and the tool-selection eval on every push and blocking merges.
- **Existing implementation and evidence:** 22-finding audit; sprint 1 fixed D1 (PKR/USD mixed total), D2 (WhatsApp crash), D3 (per-instance ids), D20 (CLAUDE.md drift), each with a failing-first test; `debt-plan.md`; `.github/workflows/ci.yml`.
- **Work still required (agent):** sprints 2–3 fixes that are safe to do.
- **Dependencies:** step 27 (can run in parallel by instruction).
- **Changes made this session:** none.
- **Tests and verification:** the four fix tests; CI has not run on GitHub.
- **Blockers:** the founder must confirm/reject the triage and make CI required.
- **Human tasks:** confirm triage; push so CI runs; set the required check; approve CLAUDE.md additions; practice; reflection; tag `step-28-done`.

### Step 29 - The Worker Platform
- **Status:** IMPLEMENTED, NOT VERIFIED against real AI Gateway/models
- **Requirements / acceptance:** control plane with versioned workers and lifecycle; model router with data classes and fallbacks; governance role contracts; context planner; routing report; public API with hashed scoped keys, OpenAPI and signed webhooks; an open-weight trial with a decision.
- **Existing implementation and evidence:** `src/platform/control-plane.ts`, `model-router.ts`, `governance.ts`, `src/api/public-api.ts`; 12 tests; `docs/platform-policy.md`.
- **Work still required (agent):** create the AI Gateway resource and route real calls through it; run the open-weight trial (needs model access).
- **Dependencies:** step 28.
- **Changes made this session:** none.
- **Tests and verification:** 12 tests (in-memory stores); no real AI Gateway.
- **Blockers:** AI Gateway creation + model keys; the open-weight candidate decision.
- **Human tasks:** decide the three TO CONFIRM items; read a week's routing report; practice; reflection; tag `step-29-done`.

### Step 30 - Tenant Walls and Deletion
- **Status:** IMPLEMENTED, NOT VERIFIED on Neon/R2/DO
- **Requirements / acceptance:** `stores.md` for every store; a cross-tenant suite over every store in CI; per-company connector credentials; deletion scripts with lineage, verification and erasure records; `deletion.md`; a security-reviewer role-play.
- **Existing implementation and evidence:** `docs/stores.md`, cross-tenant suite (10 stores + injected invoice), deletion with lineage/verification/erasure record, `delete-company.ts`, `delete-conversation.ts`, `docs/deletion.md`, CI file.
- **Work still required (agent):** deploy-time deletion adapters for Neon, R2 and Durable Objects (in-memory adapters used today).
- **Dependencies:** step 29.
- **Changes made this session:** none.
- **Tests and verification:** cross-tenant 10 pass and deletion 4 pass against in-memory stores; no Neon/R2/DO run.
- **Blockers:** R2 is not enabled; founder's retention decisions.
- **Human tasks:** choose retention periods; run deletion on a Neon branch; make CI required; reviewer Q&A; practice; reflection; tag `step-30-done`.

### Step 31 - Keep Personal Data in Its Place
- **Status:** IMPLEMENTED, NOT VERIFIED (the real model and the Container are BLOCKED)
- **Requirements / acceptance:** `personal-data-flows.md` with a chosen action per flow; a privacy-filter service (OpenAI privacy-filter via Transformers.js) in a Container; `src/privacy/` as the only caller with detect/mask/maskAndRestore, fail closed; placeholder mapping in Neon under RLS with retention and deletion; ≥100 labelled texts' eval with operating points; canary suite.
- **Existing implementation and evidence (this session):** `src/privacy/` (types, rules, span merge, mask/maskAndRestore, memory+Neon placeholder store, fail-closed flows, Container HTTP adapter); `migrations/0006_privacy_placeholders.sql` applied to the Neon dev branch; `privacy-filter/` service (Zod shapes, `POST /detect`, `GET /health`, unknown-label startup refusal, Dockerfile with baked weights); `docs/personal-data-flows.md` with 20 flows and the action column empty; `src/privacy/eval.ts` + 100-case labelled corpus + scorer; `docs/privacy-filter-eval.md` with the real rules-only baseline; `venture/toolkit/privacy-check/privacy-check.mjs` with a self-test; `step-31-.../NOTES.md`.
- **Work still required (agent):** run Privacy Filter on the 100 texts once the weights can be loaded; measure worker accuracy with/without masking; wire the module into the live worker and MCP flows; add the mapping to the deployed deletion adapters.
- **Dependencies:** step 30.
- **Changes made this session:** the module, migration, service, eval, docs and toolkit script above.
- **Tests and verification:** privacy + cross-tenant + deletion suites 40 passed; `test/privacy/placeholders.integration.test.ts` 1 passed on real Neon as `ledger_worker` (tenant wall, retention, erasure); service shape tests 3 passed; typecheck clean both packages; `privacy-check --self-test` ok. The 20-minute model run downloaded nothing and timed out.
- **Blockers:** `huggingface.co` is unreachable from this machine (the weights cannot be downloaded); the Cloudflare account is on the free plan, so Containers are refused ("Deploying containers requires the Workers Paid plan").
- **Human tasks:** fill the action column and retention; choose operating points; enable Workers Paid or accept the limit in writing; a qualified expert's confirmation; practice; reflection; tag `step-31-done`.

### Step 32 - Search by Meaning
- **Status:** IMPLEMENTED, NOT VERIFIED (real `bge-m3` and host runs pending)
- **Requirements / acceptance:** pgvector `documents`/`passages` with forced RLS; ingest through the Workflow with embedding; `search_documents` citing document/line or abstaining; a ≥20-question retrieval set with 5 unanswerable and 2 cross-company in CI; KSoR-admitted knowledge passages with versions, drafts never found; cross-tenant test.
- **Existing implementation and evidence (this session):** `src/search/` (embedder contract + test embedder + Workers AI adapter, memory and pgvector Neon stores, privacy-gated idempotent ingest, hybrid search with citations and abstention, knowledge publish that skips drafts); `migrations/0007_search_pgvector.sql` applied on Neon; the `search_documents` tool in the one registry; `evals/retrieval.jsonl` (21 questions), docs, targets; `step-32-.../NOTES.md`.
- **Work still required (agent):** run the question set with real `bge-m3` once the AI binding is deployed; add the ingest Workflow shell in `deploy/`.
- **Dependencies:** step 31.
- **Changes made this session:** the search module, migration, tool, eval files and NOTES above.
- **Tests and verification:** `test/search` 14 passed; Neon integration 2 passed (B's closest passage never returned to A; knowledge table write refused); retrieval set recall 0.83 / abstention 1.00 with the test embedder; typecheck clean.
- **Blockers:** the real embedder needs a deployed Worker with the AI binding; Claude/ChatGPT screenshots need the founder's accounts.
- **Human tasks:** own the question set and targets; choose the threshold; manual pass in Claude and ChatGPT; practice; reflection; tag `step-32-done`.

### Step 33 - Security and Compliance as Product
- **Status:** IMPLEMENTED, NOT VERIFIED (documents are preparation, not a certification)
- **Requirements / acceptance:** `framework-review.md` (one framework, gaps, sequence, "not a certification"), security page, subprocessors, questionnaire with evidence; an append-only audit log beside the DSoR records, owner-readable only; a monthly access review; retention per data class with a scheduled deletion job and test; deploy checklist line.
- **Existing implementation and evidence (this session, subagent):** `src/compliance/` (audit store memory+Neon, access review, retention job); `migrations/0008_audit_and_retention.sql` (applied on Neon by the coordinating agent); `test/compliance/` 27 tests; `venture/docs/security/` four documents (SOC 2 drafted, 32 controls, gaps, 48 questionnaire answers each with evidence or GAP); `deploy.md` line; `step-33-.../NOTES.md`.
- **Work still required (agent):** wire live sign-in/role-change/export/deletion events, schedule the access review and the retention Cron, and add retention targets for the real tables.
- **Dependencies:** steps 30-32.
- **Changes made this session:** the module, migration, tests, docs and NOTES; the migration applied on the Neon dev branch.
- **Tests and verification:** `test/compliance` **27 passed** (re-run and confirmed); `test/compliance/audit-neon.integration.test.ts` **2 passed on real Neon** (insert per company, owner-only reads, cross-company write refused, update/delete refused for the worker and the owner, retention policies read-only); typecheck clean.
- **Blockers:** the founder's framework and retention decisions; DPAs and provider settings; a qualified reviewer before any customer sees the claims.
- **Human tasks:** pick the framework, decide retention, sign DPAs, fill the security contact, qualified review, practice, reflection, tag `step-33-done`.

### Step 34 - Every Client, Every Release
- **Status:** IMPLEMENTED, NOT VERIFIED (no real client run)
- **Requirements / acceptance:** a ≥40-request connector eval with expected tool/screen/confirmation; Promptfoo through the Claude API MCP connector against staging; `client-matrix.md` with a manual pass; CI running `ksor build`, Vitest and the eval, blocking deploy below target; a weekly production eval; screenshots in three clients.
- **Existing implementation and evidence (this session, subagent):** `evals/connector.jsonl` (46 rows: 22 no-tool, 5 approval, 2 screen), `evals/connector.md` (draft ownership), the Promptfoo config and per-row assertions, `docs/client-matrix.md` (every untested cell UNCONFIRMED), `.github/workflows/connector-eval.yml` (90% gate proposed, weekly production run, deploy block), `src/evals/connector-set.ts` with validation against the registry, and `step-34-.../NOTES.md`.
- **Work still required (agent):** none until the connector can be reached; the gate has not run on GitHub.
- **Dependencies:** steps 21-23, 32-33.
- **Changes made this session:** the eval set, config, validation module, CI workflow, matrix and NOTES.
- **Tests and verification:** `test/evals/connector-set.test.ts` **14 passed** (re-run and confirmed by the coordinating agent); typecheck of that module clean; no real eval run.
- **Blockers:** `ANTHROPIC_API_KEY`, staging/production URLs and the test company token; the manual pass needs the founder's apps.
- **Human tasks:** own/rewrite the 46 expected outcomes; set the target score; the manual pass and screenshots in each app; practice; reflection; tag `step-34-done`.

### Step 35 - Production Ready (Defence 5)
- **Status:** IMPLEMENTED, NOT VERIFIED (no real load run, restore or drill)
- **Requirements / acceptance:** a 10× load test with a budget cap and `load-report.md`; correlated OTel traces/logs with no customer content; `service-levels.md` with symptom alerts; a restore drill on a Neon branch; `runbook.md` + an incident drill by another person; a status page; Defence 5.
- **Existing implementation and evidence (this session, subagent):** `scripts/load-test.ts` (refuses without `--max-cost-usd`, estimates first, zero-cost recorded-answer run, busiest moment, percentiles, failures, JSON summary); `test/load/load.test.ts` (7); `src/operations/service-levels.ts` with `test/operations/service-levels.test.ts` (5); `docs/service-levels.md`, `docs/runbook.md` (five incidents, stop switches), `docs/restore-drill.md` and `docs/incident-drill.md` templates with a founder-only section; `step-35-.../NOTES.md`.
- **Work still required (agent):** OTel wiring in the deploy shell once a deployment is approved.
- **Dependencies:** step 34.
- **Changes made this session:** the harness, evaluator, docs and NOTES.
- **Tests and verification:** `test/load test/operations` **12 passed** (re-run and confirmed); typecheck of those modules clean. No staged run.
- **Blockers:** a real 10× run with model calls needs staging and a budget; the restore needs the founder's Neon action; the drill needs another person; the status page needs a host.
- **Human tasks:** approve and run the real load test; run the Neon restore; the incident drill with a partner; the status page; record Defence 5; second-AI review; practice; reflection; tag `step-35-done`.

---

## Milestone 6 - A Business That Grows (Steps 36–42)

### Step 36 - Know Your Numbers
- **Status:** IMPLEMENTED, NOT VERIFIED (real bills and pilot data pending)
- **Requirements / acceptance:** `reports/contribution.ts` with tests (per customer and per worker; Contribution I and II; the privacy Container as its own line); reconciliation against provider bills explaining every >5% difference; `reports/sensitivity.ts`; `unit-economics.md` with the last pilot month, biggest line, 50%/70% price floors, CAC/LTV/payback with calculations and confidence.
- **Existing implementation and evidence (this session, subagent):** `src/reports/` (contribution with exact bigint money and an explicit FX rate, reconciliation with >5% flags, sensitivity over review rate, model mix and context length); 26 tests; `venture/docs/unit-economics.md` (only sourced numbers; CAC/LTV/payback PENDING - none invented); `step-36-.../NOTES.md`.
- **Work still required (agent):** none in the core.
- **Dependencies:** steps 25, 31 (privacy line), 37 (revenue) for real numbers.
- **Changes made this session:** the report modules, tests, unit-economics template and NOTES.
- **Tests and verification:** `test/reports` **26 passed** (re-run and confirmed); typecheck clean.
- **Blockers:** no pilot month, no provider bills, no CAC records exist yet.
- **Human tasks:** download the bills; fill CAC/LTV/payback; decide the price against the floors; practice; reflection; tag `step-36-done`.

### Step 37 - Get Paid
- **Status:** NOT STARTED (no NOTES; no payments code)
- **Requirements / acceptance:** Stripe test mode products/prices, a customer per company, usage reported per accepted result with idempotency; a paid check on every API/MCP call and process start; payment by elicitation to your own page, never card details in chat; disputes and credits; the five billing tests; `pricing.md`, `order-form.md`, `terms.md`, `renewal.md`, `payments-from-abroad.md`.
- **Existing implementation and evidence:** none for this step (pricing exists in `first-price.md`).
- **Work still required (agent):** the payments port with a fake gateway, the paid check in the tenant module, the five tests.
- **Dependencies:** steps 30 and 36.
- **Changes made this session:** none.
- **Tests and verification:** none.
- **Blockers:** a Stripe (or local) sandbox account is not configured here.
- **Human tasks:** create the sandbox; the founder's pricing decision; lawyer read of terms; practice; reflection; tag `step-37-done`.

### Step 38 - Generative UI
- **Status:** NOT STARTED (no NOTES; no dashboard)
- **Requirements / acceptance:** `parts.md` with 4–6 parts from real questions; a React parts library in one `ui://` bundle; `show_dashboard` taking approved part names and a fixed data-query enum, values fetched by the server; links to the review screen and task status; the step 22 screen rebuilt from the parts; an intent eval of 20 with ≥17; screenshots in Claude, ChatGPT and text.
- **Existing implementation and evidence:** the step 22 review screen (HTML) exists; no dashboard.
- **Work still required (agent):** the parts library, `show_dashboard`, intent eval file and tests.
- **Dependencies:** steps 22 and 32.
- **Changes made this session:** none.
- **Tests and verification:** none.
- **Blockers:** real customer questions; host runs for screenshots.
- **Human tasks:** collect real questions; decide the data-query list; deploy and screenshot in both hosts; practice; reflection; tag `step-38-done`.

### Step 39 - Skills over MCP
- **Status:** IMPLEMENTED, NOT VERIFIED (the MCP extension transport and host test are pending)
- **Requirements / acceptance:** shared and per-company skills stored in Neon under RLS, listed/served through the tenant module, private caching, drafts never served, approvals in the audit log, owner-controlled connection, cross-company listing test, `skills-over-mcp.md`, `skills.png`.
- **Existing implementation and evidence (this session):** `src/skills/` (types, memory + Neon stores, the service with a private cache and connection rules, the company-skill builder); `migrations/0009_skills.sql` applied on Neon; the `list_skills` and `get_skill` tools in the one registry; `docs/skills-over-mcp.md`; `step-39-.../NOTES.md`.
- **Work still required (agent):** the actual Skills over MCP extension transport when the client support is settled; wire step 33's audit log into the approval hook.
- **Dependencies:** steps 38-40 in the sequence (built ahead of 37-38 in this session).
- **Changes made this session:** the skills module, migration, two tools, plan doc and NOTES.
- **Tests and verification:** `test/skills` 10 passed; Neon integration 3 passed (A never sees B's skill, connection policies per company, worker cannot write `shared_skills`); deletion/skills/privacy/search 57 passed together; typecheck clean.
- **Blockers:** real host testing needs the founder's Claude/ChatGPT accounts; the expert's approval of the shared skill.
- **Human tasks:** expert/owner approvals; test in a real app and save `skills.png`; practice; reflection; tag `step-39-done`.

### Step 40 - Plugins and the Directories
- **Status:** NOT STARTED (no NOTES; no plugin package)
- **Requirements / acceptance:** `venture/plugin/` with a shared skill, 2–3 commands, the connector, a version and CHANGELOG; `distribution.md`; a listing package per directory with dated rule checklists; `customer-setup.md` walked through; a paid-check test for every command/tool.
- **Existing implementation and evidence:** none for this step.
- **Work still required (agent):** the plugin files and the distribution/listing documents.
- **Dependencies:** steps 37–39.
- **Changes made this session:** none.
- **Tests and verification:** none.
- **Blockers:** directory accounts, submission and review (human).
- **Human tasks:** read each directory's guide and date it; submit; walk through with a customer; practice; reflection; tag `step-40-done`.

### Step 41 - A Repeatable Channel
- **Status:** NOT STARTED (no NOTES; no channel experiments)
- **Requirements / acceptance:** `channel.md` choosing one channel from evidence; ≥3 experiments with hypotheses written first; scheduled outreach with per-batch approval and no contact details in Git; `funnel.md` with conversion and CAC.
- **Existing implementation and evidence:** none for this step.
- **Work still required (agent):** the funnel template and the scheduling design; real experiments need people.
- **Dependencies:** step 40.
- **Changes made this session:** none.
- **Tests and verification:** none.
- **Blockers:** real outreach and responses.
- **Human tasks:** send messages, check local rules, run experiments, commit to a channel; practice; reflection; tag `step-41-done`.

### Step 42 - The Founder Operating System (Defence 6)
- **Status:** NOT STARTED (no NOTES; no operations docs)
- **Requirements / acceptance:** `founder-audit.md`, `cadence.md`, `spec-template.md`, `bug-triage.md`; a weekly metrics brief run by a Cron Trigger from usage, contribution and funnel rows, delivered Monday without anyone starting it; `launch-gate.md` with evidence and the go-to-Scale decision; Defence 6.
- **Existing implementation and evidence:** none for this step (weekly report exists).
- **Work still required (agent):** the four documents and the weekly-brief code with tests.
- **Dependencies:** steps 36–41.
- **Changes made this session:** none.
- **Tests and verification:** none.
- **Blockers:** a two-week founder time log; Defence 6 recording; the gate decision.
- **Human tasks:** keep the time log; record Defence 6; the gate decision; second-AI review; practice; reflection; tag `step-42-done`.

---

## Milestone 7 - Scale (Steps 43–46)

### Step 43 - The Worker That Learns
- **Status:** NOT STARTED (no NOTES; no learning code)
- **Requirements / acceptance:** an `experience` table per finished assignment under RLS; a `memory` table with pgvector and provenance/scope/status, filtered by company before similarity; a weekly `Dream` Workflow writing only candidates with evidence; recurring procedures only as KSoR drafts; a Promptfoo gate with held-out cases, code checks first, a non-proposer judge, a pass bar set in advance; `learning-rules.md` committed before the first dream; cross-tenant test.
- **Existing implementation and evidence:** none for this step.
- **Work still required (agent):** the tables, the Dream Workflow and the gate in core with fake model/store.
- **Dependencies:** steps 32 and 42.
- **Changes made this session:** none.
- **Tests and verification:** none.
- **Blockers:** model access for the dream and the judge.
- **Human tasks:** write `learning-rules.md`; choose the dream model; judge three lessons; expert approves KSoR drafts; practice; reflection; tag `step-43-done`.

### Step 44 - Releases and Typed Tools
- **Status:** NOT STARTED (no NOTES; no release code)
- **Requirements / acceptance:** candidate states and immutable releases with manifests (per company and shared); a canary of ~1 in 10 with comparison and automatic + manual rollback; one typed tool specified by the founder in `docs/typed-tools/`, built with tests, calling no model; a learning budget with stop rules; `learning-report.md` with autonomy rate and cost before/after.
- **Existing implementation and evidence:** none for this step (the control plane has worker versions, not releases).
- **Work still required (agent):** the release/canary/rollback/budget module with tests; the typed-tool framework.
- **Dependencies:** step 43.
- **Changes made this session:** none.
- **Tests and verification:** none.
- **Blockers:** a measured dream/gate run from step 43.
- **Human tasks:** choose the canary share; write the typed-tool spec; approve the tool and releases; practice; reflection; tag `step-44-done`.

### Step 45 - Your Moat
- **Status:** NOT STARTED (no NOTES; no edge cases, no external adapter)
- **Requirements / acceptance:** ≥20 expert edge cases in CI with `docs/edge-cases.md`; failed cases turned into approved KSoR documents and skills naming document+version; accept/reject signals in experience records; `integration-audit.md`; a QuickBooks Online (then Xero) DSoR adapter in the vendor sandbox with per-company OAuth, rate limits, no double posting, re-read before write, `OUTCOME_UNKNOWN` reconciliation, cross-tenant suite; one deep integration on the public API; `growth-and-platform-risk.md` with a cut-off rehearsal; `moat.md` scorecard with pivot triggers.
- **Existing implementation and evidence:** the DSoR port with `native-neon` and `fake` adapters exists; no external adapter.
- **Work still required (agent):** the edge-case harness and a QBO adapter contract implementation (the sandbox and OAuth are external).
- **Dependencies:** steps 43–44.
- **Changes made this session:** none.
- **Tests and verification:** none.
- **Blockers:** the QBO/Xero vendor sandbox and OAuth credentials; a real expert.
- **Human tasks:** expert sessions and approvals; vendor account actions; score the moats yourself first; customer conversations; practice; reflection; tag `step-45-done`.

### Step 46 - The Company Runs on Workers
- **Status:** NOT STARTED (no NOTES)
- **Requirements / acceptance:** `bottleneck-map.md`; at least two of the founder's operations as AI Workers on the platform in the founder's own tenant, each with a role contract and escalation tests from recorded answers; `internal-workers.md`; `week-away.md` from a real five-working-day absence.
- **Existing implementation and evidence:** none for this step.
- **Work still required (agent):** the internal-worker definitions and tests can be prepared; the week away cannot.
- **Dependencies:** step 45.
- **Changes made this session:** none.
- **Tests and verification:** none.
- **Blockers:** a real week away with a helper.
- **Human tasks:** agree dates, write the role contracts, be unreachable five days, review the stall log; practice; reflection; tag `step-46-done`.

---

## Cross-cutting summary (21 Dec 2026)

| Steps | Status | Main blocker |
| --- | --- | --- |
| 00-03, 05, 07, 09, 11-14, 17, 19 | VERIFIED (tags mostly present) | none |
| 04, 06, 10, 15, 16, 18, 20-25, 28-30 | IMPLEMENTED, NOT VERIFIED | host runs, real people, model keys, R2, Neon/R2/DO adapters |
| 26-27 | BLOCKED | no pilot company / no production deploy |
| 31-32 | IMPLEMENTED, NOT VERIFIED (built this session) | real privacy model and Container; real `bge-m3` and host runs |
| 33-36, 39 | IMPLEMENTED, NOT VERIFIED (built this session) | host runs, real bills, the load run, the drills, expert approvals |
| 37-38, 40-46 | NOT STARTED (product primitives for some exist) | the steps are unbuilt; many need real people and accounts |

**Product test suite (21 Dec 01:02):** 237 passed, 16 skipped, 0 failed
(39 files: 36 passed, 3 skipped). Typecheck clean.

**Human-only load (see `docs/MY-HUMAN-TASKS-00-46.md`):** practice questions and
reflections in every step, Gilsdorf rounds, commits/tags/pushes, Defence 1-6
recordings, real interviews, experts, pilots, Meta/WhatsApp verification, Stripe
sandbox, R2 enablement, directory submissions, the week away, and every founder
decision.

## Changes made this session (21 Dec 2026)

**Investigated:** `test/auth.integration.test.ts` - Better Auth clears a session's
active organization when `getFullOrganization` is called for a non-member org
(its own `setActiveOrganization(token, null)` then a FORBIDDEN). The test now
restores the active organization after that negative check. The file was also
being edited by another session, which later completed the suite (it is green now).

**Built - Step 31:**
- `venture/product/src/privacy/` - `types.ts`, `rules.ts`, `spans.ts`, `mask.ts`,
  `store.ts`, `flows.ts`, `eval.ts`, `adapters/container.ts`, `index.ts`
- `venture/product/migrations/0006_privacy_placeholders.sql` (applied on the Neon dev branch)
- `venture/product/privacy-filter/` - `package.json`, `tsconfig.json`, `Dockerfile`,
  `README.md`, `src/schema.ts`, `src/filter.ts`, `src/server.ts`,
  `scripts/download-model.ts`, `test/schema.test.ts`, `test/model.smoke.test.ts`
- `venture/product/docs/personal-data-flows.md`, `venture/product/docs/privacy-filter-eval.md`
- `venture/product/test/privacy/privacy.test.ts`, `canaries.test.ts`, `eval.test.ts`,
  `container.test.ts`, `placeholders.integration.test.ts`
- `venture/toolkit/privacy-check/privacy-check.mjs`
- `step-31-keep-personal-data-in-its-place/NOTES.md`

**Built - Step 32:**
- `venture/product/src/search/` - `embedder.ts`, `store.ts`, `neon-store.ts`,
  `ingest.ts`, `service.ts`, `publish.ts`
- `venture/product/migrations/0007_search_pgvector.sql` (applied on the Neon dev branch)
- `venture/product/evals/retrieval.jsonl`, `retrieval-docs.json`, `retrieval-targets.json`, `retrieval.md`
- `venture/product/test/search/retrieval.test.ts`, `publish.test.ts`, `tool.test.ts`,
  `ingest-privacy.test.ts`, `search-neon.integration.test.ts`
- `venture/product/src/tools/registry.ts` - added the `search_documents` tool and `search` dep
- `step-32-search-by-meaning/NOTES.md`

**Edited:** `venture/product/docs/stores.md` (the privacy, search, skills and knowledge stores),
`venture/product/docs/mcp-tools.md` (pending), `venture/product/src/deletion/deletion.ts`
(placeholder mappings and company skills in the deletion world),
`venture/product/test/cross-tenant/isolation.test.ts` (the mapping tenant-wall test).

**Built - Step 33 (subagent, verified):** `venture/product/src/compliance/` (`types.ts`, `audit.ts`,
`access-review.ts`, `retention.ts`, `index.ts`), `test/compliance/` (3 test files + the Neon
integration test), `migrations/0008_audit_and_retention.sql` (applied on Neon),
`venture/docs/security/` (`framework-review.md`, `security-page.md`, `subprocessors.md`,
`questionnaire.md`), `venture/product/docs/deploy.md` (one line),
`step-33-security-and-compliance-as-product/NOTES.md`.

**Built - Step 34 (subagent, verified):** `venture/product/evals/connector.jsonl`, `connector.md`,
`connector/promptfooconfig.yaml`, `connector/tests.cjs`, `venture/product/docs/client-matrix.md`,
`.github/workflows/connector-eval.yml`, `venture/product/src/evals/connector-set.ts`,
`venture/product/test/evals/connector-set.test.ts`, `step-34-.../NOTES.md`.

**Built - Step 35 (subagent, verified):** `venture/product/scripts/load-test.ts`,
`venture/product/test/load/load.test.ts`, `venture/product/src/operations/service-levels.ts`,
`venture/product/test/operations/service-levels.test.ts`, `venture/product/docs/service-levels.md`,
`runbook.md`, `restore-drill.md`, `incident-drill.md`, `step-35-.../NOTES.md`.

**Built - Step 36 (subagent, verified):** `venture/product/src/reports/` (`contribution.ts`,
`reconciliation.ts`, `sensitivity.ts`), `venture/product/test/reports/` (3 files),
`venture/docs/unit-economics.md`, `step-36-.../NOTES.md`.

**Built - Step 39:** `venture/product/src/skills/` (`types.ts`, `store.ts`, `neon-store.ts`,
`service.ts`, `company-skill.ts`), `migrations/0009_skills.sql` (applied on Neon),
`venture/product/test/skills/` (2 files + the Neon integration test),
`venture/product/docs/skills-over-mcp.md`,
`venture/product/src/tools/registry.ts` (the `list_skills` and `get_skill` tools and the `skills` dep),
`step-39-skills-over-mcp/NOTES.md`.

**Built - Step 30 gap:** `venture/product/src/deletion/neon-targets.ts`,
`venture/product/test/deletion/deletion-neon.integration.test.ts`.

## Tests executed this session

| Command | Result |
| --- | --- |
| `node --env-file=.env node_modules/vitest/vitest.mjs run` (venture/product) | 193 passed, 3 failed (auth.integration), 16 skipped, 29 files |
| `test/auth.integration.test.ts` after the first fix attempt | still failing while another session was editing the file |
| `node --env-file=.env node_modules/vitest/vitest.mjs run` (venture/product), 21 Dec 01:02 | **237 passed, 16 skipped, 0 failed** (36 files passed, 3 skipped) after steps 31-32 were added and the auth integration was completed |
| **FINAL** `node --env-file=.env ... vitest run` (venture/product), 21 Dec 01:25 | **332 passed, 16 skipped, 0 failed** (50 files passed, 3 skipped) after steps 31, 32, 33, 34, 35, 36 and 39 were added |
| `test/compliance` / `test/reports` / `test/load test/operations` / `test/skills` / `test/search` / `test/privacy` | each re-run by the coordinating agent and confirmed: 27 / 26 / 12 / 10 / 14 / 19 passed |
| `test/compliance/audit-neon.integration.test.ts` on Neon | 2 passed |
| `test/skills/skills-neon.integration.test.ts` on Neon | 3 passed |
| `test/deletion/deletion-neon.integration.test.ts` on Neon | 1 passed |
| `npm test` in `privacy-filter` (shape rules) | 3 passed |
| `test/privacy/placeholders.integration.test.ts` on Neon | 1 passed |
| `test/search/search-neon.integration.test.ts` on Neon | 2 passed |
| retrieval question set (test embedder) | recall 10/12 = 0.83, abstention 9/9 = 1.00 |
| `tsc --noEmit` (venture/product and privacy-filter) | clean |
