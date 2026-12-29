# Restore + drill evidence — DRAFT (PENDING REAL DRILL)

**Status:** APPROVED AS DRAFT TEMPLATE (founder approved 2026-12-29) — not evidence until a real backup restore and an incident/restore drill are performed and recorded. Do not fabricate.

## Backup/restore scope
- System: Neon Postgres (product DB) / R2 (receipts) / Worker config
- What is backed up:
- Backup frequency / retention (confirm with provider settings):
- RPO target (proposed): 24h
- RTO target (proposed): 4h

## Restore run (real)
- Date/time:
- Environment: (dev/staging restore test — do NOT overwrite production without plan)
- Backup point used:
- Restore steps taken:
- Restore completed? yes/no
- Actual RPO achieved:
- Actual RTO achieved:
- Data integrity checks (counts/checksums/sample records):
- Result: PASS / FAIL

## Incident drill (real)
- Date/time:
- Scenario (e.g. DB unavailable / bad deploy / stuck workflow):
- Detection (alert/monitor/user report):
- Who responded (role): Founder
- Timeline:
  - Detected at:
  - Mitigated at:
  - Resolved at:
- Actions taken:
- Customer impact (if any):
- Root cause:
- Follow-up fixes:

## Evidence
- Command/log output (sanitized):
- Screenshots:
- Ticket/notes link:

**Founder confirmed:** __________________  **Date:** __________
