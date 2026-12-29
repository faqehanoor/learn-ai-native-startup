# Defence 6 — draft script (founder to review, edit, record)

**Status:** APPROVED AS DRAFT (founder approved 2026-12-29) — founder must still edit in their own words, record (<=5 min), and paste the link at the top of `step-42-the-founder-operating-system/NOTES.md`.

## Recording checklist
- [ ] Up to 5 minutes
- [ ] Cover the Launch exit test (all 3 parts) with evidence
- [ ] State your decision and the strongest argument against it
- [ ] Name one thing you stopped doing yourself
- [ ] Link pasted at top of `step-42-the-founder-operating-system/NOTES.md`

## Draft talk track (edit into your own words)

**1) Opening (10s)**
"I’m the founder of Ledger Desk. This is Defence 6 — the Launch gate. I’m deciding based on evidence, not optimism."

**2) Part 1 — Repeatable growth with known unit economics (NOT PASSING) (60-90s)**
- Channel chosen: outbound DMs to independent retail shop owners (`venture/docs/channel.md`, decision log 2026-12-27).
- Experiment 01 ran (founder-reported): 20 contacts → 10 replies → 5 meaningful conversations → 0 pilots → 0 paying (`venture/docs/funnel.md`).
- Experiments 02 and 03 not run yet, so no repeatability proof.
- CAC cannot be computed because no customers were won (cost recorded: 3 hrs × PKR 3,560/hr = PKR 10,680, PKR 0 spend). LTV and payback are unknown (no pilot month, no revenue) (`venture/docs/unit-economics.md`).

**3) Part 2 — Product holds production load (NOT PASSING) (45-60s)**
- Code and tests exist, but there is no evidence in the repo for load tests, service levels/SLOs, alerts, restore, or a restore/incident drill. `service-levels.md` and deploy report are missing/draft only.

**4) Part 3 — Operations run without founder (PARTIAL) (60-90s)**
- I audited two weeks of work and sorted it into automate/delegate/founder-only (`venture/docs/operations/founder-audit.md`).
- Cadence, spec template, and bug triage rules are written (`venture/docs/operations/`). Cross-tenant leak is always S1.
- Weekly metrics brief is coded and tested (19 tests) and cron-wired, but not deployed end-to-end with a real per-company RLS source and real sender.
- No "week without founder" evidence yet (`week-without-founder.md` is a draft template).

**5) Decision + strongest argument against it (30-45s)**
- Decision: **Stay in Launch** (not ready for Scale).
- Strongest argument against: foundations exist (rules, tested code, partial channel signal), so staying in Launch too long could slow learning. But scaling now would scale uncertainty — no proven channel economics and no production-hold evidence.

**6) One thing I stopped doing myself (15-20s)**
- I stopped treating weekly numbers as a manual hand-compiled task: the weekly brief and funnel summary are rule/schedule-driven. I still supply inputs and approve decisions; once deployed with real inputs, I stop compiling weekly numbers myself.

**7) Close (10s)**
"Next: run experiments 02-03 with real logged evidence, get a paying pilot to compute CAC/LTV/payback, produce load/SLO/alert/restore/drill evidence, and complete one real week without founder."

**Commit to add (from independent review):** "I’m keeping STAY IN LAUNCH, and the next phase is about converting customer interest into paid, safely delivered evidence — not just completing more technical documentation."

## Founder confirmation
- [ ] I edited this into my own words
- [ ] I recorded Defence 6
- [ ] I pasted the link at the top of `step-42-the-founder-operating-system/NOTES.md`

**Recording link:** __________________
