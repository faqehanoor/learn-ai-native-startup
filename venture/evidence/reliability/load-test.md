# Load test evidence — DRAFT (PENDING REAL RUN)

**Status:** APPROVED AS DRAFT TEMPLATE (founder approved 2026-12-29) — not evidence until a real load test is run and results are recorded. Do not fabricate numbers.

## Plan (confirm before run)
- Date/time:
- Environment: staging / production (choose; prefer staging first)
- Tool: (e.g. k6 / autocannon / wrangler-based script)
- Target endpoints/flows:
  - `GET /health` or equivalent
  - MCP/read: `ask_books`, `get_close_status`
  - Write: `record_expense` (idempotent key)
  - Workflow: monthly close start/status
- Tenant isolation during test: use synthetic test companies only; no real customer data.
- Load profile:
  - Warm-up:
  - Steady load (expected):
  - Peak/burst:
  - Duration:

## Success criteria (proposed)
- p95 latency within SLO targets (`venture/docs/service-levels.md`)
- Error rate < 1% (excluding planned 4xx)
- No cross-tenant data observed
- No stuck workflows / no data corruption

## Results (fill after real run)
| Scenario | VUs/req rate | Duration | p50 | p95 | p99 | Error % | Notes |
|---|---:|---:|---:|---:|---:|---:|---|
|  |  |  |  |  |  |  |  |

## Evidence attachments
- Raw output file/link:
- Screenshot/export:
- Commit/version tested:

## Findings / actions
- Bottlenecks:
- Fixes:
- Re-test needed? yes/no

**Founder confirmed:** __________________  **Date:** __________
