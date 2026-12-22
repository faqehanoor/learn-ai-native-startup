# Step 42: The Founder Operating System

## Practice questions

Practice: 10 of 10 (1 B, 2 A, 3 C, 4 C D, 5 D, 6 B, 7 A, 8 B, 9 D, 10 C)
Missed: none

Answered on 21 Dec 2026, without AI help; marked afterwards by the practice-questions script.

## Reflection

1. I learned that founders need an operating system for managing their time, decisions, projects, and team activities. Time audits, regular cadence, specification templates, bug triage, weekly briefs, and launch gates help create consistency.
2. The challenging part was understanding how different operating practices work together. I approached this by viewing them as one structured workflow instead of separate management tasks.
3. I will explore better planning systems, project management workflows, bug prioritization, and weekly reporting.

## Build: the agent side of step 42

### What was built

- `venture/docs/operations/founder-audit.md`: the two-week log, the sort into automate / delegate / founder-only, the challenge owed every "founder-only", totals, what I stopped doing, the first three moves.
- `venture/docs/operations/cadence.md`: the sprint and weekly rhythm template, who does what, the rules the cadence keeps, and the Monday brief's Cron Trigger line (documented, not added to `wrangler.jsonc`).
- `venture/docs/operations/spec-template.md`: the minimum spec - problem, user evidence against `scope.md`'s evidence rule, done-when sentence, failure cases, tenant impact, cost impact, roles and approvals, observability, privacy, release, open questions.
- `venture/docs/operations/bug-triage.md`: the decision tree, severity / owner / response table (cross-tenant leak always S1), the record, and what triage must not do.
- `venture/product/src/operations/weekly-brief.ts`: a pure `buildWeeklyBrief` over the week's usage rows, the contribution snapshot and the funnel, plus `formatWeeklyBrief`. It reuses `weeklyReport` and the contribution helpers (`formatContribution`, `formatMicroUsd`, `roundFraction`, `microUsd`), keeps money in bigint micro-USD, marks a missing number as missing (never zero), never sums two currencies, and puts no customer name or company id in its output.
- `venture/product/test/operations/weekly-brief.test.ts`: 8 behavioural tests - a quiet week, a cost jump as the move that matters, a missing metric with its reason, exact cost per job, two currencies never summed (and the floor once converted), no customer content, the autonomy floor, and invalid input.

Test: `npx vitest run test/operations/weekly-brief.test.ts` - 8 passed. Typecheck (`tsc --noEmit`) - clean on the final run (an unrelated error in `src/releases/canary.ts` appeared mid-session from parallel work and was gone by then; I did not touch it).

### TO CONFIRM (founder)

- The two-week time log and the sort in `founder-audit.md` (the AI left every entry blank on purpose).
- The sprint length, the rhythm's days and hours, the team, and who "the founders" are.
- The response times in `bug-triage.md` (proposals, marked) and the funnel stages against `funnel.md`.
- The brief's thresholds: the autonomy floor (none by default - `metrics.md` leaves it open), the contribution floor (0), and the cost-jump ratio (1.5, the step 35 default).
- Where the brief is delivered.

### What is left

- The Cron Trigger wiring: the `"triggers": { "crons": ["0 8 * * MON"] }` line in `wrangler.jsonc` and the scheduled handler that reads each company's usage under its own row-level security or an audited service identity, builds the contribution statement, calls `buildWeeklyBrief` and sends the text. The line is documented in `cadence.md`; the config change needs the founder's approval at deploy.
- The founder's two-week time log, then the sort and the first three moves.
- `venture/docs/launch-gate.md` (the three parts with evidence and the decision) and **Defence 6** (record it and put the link at the top of this file).

## What I would do differently

**Draft written with my AI from this step's notes - confirm or rewrite in your own words.**

If I did this step again, I would keep the two-week time log from the first day, because the audit and the sort are blank until I do. I would decide the sprint length, the rhythm and the brief's thresholds before the code is built, since those numbers are the founder's. I would then wire the Monday brief to its Cron Trigger with my approval at deploy and write `launch-gate.md` and record Defence 6, which are still left.
