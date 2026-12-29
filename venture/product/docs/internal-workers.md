# Internal workers and their role contracts (DRAFT — founder to confirm)

**Drafted:** 2026-12-29. Founder must review/fill/confirm every field. No person names/emails/phones.

Internal tenant: Ledger Desk (internal) — TO CONFIRM (founder) tenant id/name in control plane.

## Worker 1: support-triage

- Worker id and name: `support-triage` / "Support triage worker"
- Job: Answer routine support questions from approved help content and first-sort bugs by the bug-triage tree; escalate anything outside rules.
- Tools it may use: approved help-content lookup, bug-triage rules, escalation handoff (no direct customer data changes).
- It may do alone: `answer-from-approved-help`, `label-triage`.
- It must escalate: `over-limit`, `personal-data`, `legal`, `unclear`, `needs-person`, `out-of-scope`.
- Escalation path, first step: role **founder (on-call)**, channel `approval-link`, within **60** minutes.
- Fallback step: role **founder backup** (TO CONFIRM), channel `email`, within **240** minutes.
- While waiting: case stays queued/escalated; no action taken; no customer promised a fix.
- Records as evidence: case id, reason code, why, escalation target/due time, action taken (or none).
- Must never do: approve own escalation, access another company's data, send messages to real people, change pricing/terms, close an S1 without founder decision.

## Worker 2: weekly-metrics-brief

- Worker id and name: `weekly-metrics-brief` / "Weekly metrics brief worker"
- Job: Prepare and deliver the weekly metrics brief from approved aggregate sources on schedule; escalate missing/broken sources or decisions.
- Tools it may use: usage/contribution/funnel read (per-company RLS/audited service identity), brief formatter/sender.
- It may do alone: `prepare-weekly-brief`, `send-weekly-brief`.
- It must escalate: `out-of-scope`, `personal-data`, `unclear`, `needs-person`.
- Escalation path, first step: role **founder (ops owner)**, channel `approval-link`, within **120** minutes.
- Fallback step: role **founder backup** (TO CONFIRM), channel `email`, within **480** minutes.
- While waiting: no brief sent if data is incomplete/unsafe; log reason.
- Records as evidence: run date, companies read count, sent/not-sent, reason.
- Must never do: include customer names/company ids in brief, read cross-tenant data, guess missing numbers as zero, send when company directory/read fails.

## TO CONFIRM (founder)
- Confirm both workers and their contracts.
- Confirm fallback role names and response times.
- Confirm internal tenant id/name and where escalations land.
- Confirm registration/version and who may suspend/retire.