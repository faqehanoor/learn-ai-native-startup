# Ops tests run (real evidence)

**Status:** RECORDED (real local test run). This is code/test evidence only — not load/SLO/alert/restore/drill evidence.

## Latest run
- Date: 2026-12-29
- Command: `npx vitest run test/operations` (run in `venture/product`)
- Result: **PASS**
- Test files: 3 passed (3)
- Tests: 19 passed (19)
- Duration: 1.39s

## Previous run (same day)
- Result: PASS (3 files, 19 tests, 980ms)

## Files covered
- `test/operations/brief-runner.test.ts`
- `test/operations/service-levels.test.ts`
- `test/operations/weekly-brief.test.ts`

## What this proves
- Weekly brief logic, service-levels logic, and brief-runner logic pass their current automated tests (made-up/test data as designed).

## What this does NOT prove
- No real load test, no real SLO measurement, no alert firing evidence, no backup restore, no incident/restore drill, no production deploy, no real "week without founder", no real channel/CAC/LTV/payback data.

**Founder confirmed:** pending (founder to review/confirm)

## Full product suite run (Neon configured, 2026-12-30)

- Date: 2026-12-30
- Environment: local Windows shell with Neon DATABASE_URL and TEST_DATABASE_URL set (values not recorded)
- Command: cmd /c \"npm test\" in enture/product
- Result: **PASS**
- Test files: **87 passed (87)**
- Tests: **711 passed (711)**
- Duration: 86.05s

### Notes
- Includes Neon integration suites (auth, RLS, worker grants, workflow, search, SSO, deletion, feedback, privacy placeholders, audit, skills, atomicity) that were previously skipped when no DB env was set.
- One test drift was fixed before the passing run: 	est/worker-grants.integration.test.ts intended-grant map updated to match the current schema grants (same change-set).
- This is test evidence, not production/load/restore/alert evidence.