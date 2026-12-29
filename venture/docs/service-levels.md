# Service levels (SLOs) — DRAFT

**Status:** APPROVED AS DRAFT TEMPLATE (founder approved 2026-12-29). Real measurement/load/SLO evidence still pending.

> Honest note: These are proposed service levels, not measured SLOs. They become evidence only after load tests, monitoring, and real run data confirm them.

## Proposed service levels (to confirm)

| Service / user journey | SLI (how measured) | Proposed target (SLO) | Measurement window | Evidence |
|---|---|---|---|---|
| Web/API availability (customer door / MCP) | Successful responses / total requests (excluding 4xx client errors) | 99.5% monthly (proposed) | 30 days | PENDING — add monitor/uptime report link or screenshot |
| `ask_books` / read tools latency | p95 response time | < 2s p95 (proposed) | 7-day window | PENDING — load test / monitoring export |
| `record_expense` / write actions | p95 response time; success rate | < 3s p95; 99% success (proposed) | 7-day window | PENDING |
| Monthly close workflow completion | Close completes without manual rescue | 99% of runs complete (proposed) | per month | PENDING — workflow run logs |
| Weekly metrics brief delivery | Brief delivered by Monday 08:00 UTC schedule | 99% on-time (proposed) | monthly | PENDING — cron/run evidence |
| Data restore (RPO/RTO) | Restore point / restore time from backup | RPO 24h, RTO 4h (proposed) | per drill | PENDING — restore drill record |

## Error budget (proposed)
- 99.5% availability = ~3h 39m downtime budget per 30 days.
- Budget policy (draft): if budget burns >50% mid-month, pause non-critical launches and fix reliability.

## Alerts (to configure)
| Alert | Condition | Channel | Owner | Evidence |
|---|---|---|---|---|
| Availability drop | < 99.5% over 1h | email/on-call (founder) | Founder | PENDING |
| 5xx spike | > 2% 5xx over 5 min | email | Founder | PENDING |
| Workflow failure | monthly close fails / stuck | email | Founder | PENDING |
| Brief not delivered | Monday 08:15 UTC no delivery | email | Founder | PENDING |

## Dependencies / assumptions
- Hosting: Cloudflare Workers/Durable Objects/Workflows (see `venture/product/`).
- DB: Neon Postgres (RLS). Backups/restore depend on Neon plan/settings — confirm.
- Model/provider: via gateway; outages degrade AI features but must not corrupt books.

## Founder confirmation
- [ ] I reviewed these SLO targets.
- [ ] I confirmed or changed targets.
- [ ] I confirmed alert channels/owner.
- [ ] Evidence links added after real measurement/drill.

**Confirmed by founder:** __________________  **Date:** __________
