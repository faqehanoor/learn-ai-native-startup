# Step 28: Pay Down the Debt

**Done when (drafted with my AI, confirm it is yours):** `debt-audit.md` lists real findings with evidence and their risk at ten times the customers, `debt-plan.md` triages and sequences them with dates for acceptable debt, sprint 1 is done with a test that failed first for each fix, CI runs the type check, the tests, the cross-tenant suite and the tool-selection scorer on every push and blocks a merge, and `CLAUDE.md` records the decisions that lived only in code.

## What I did (with my AI, 20 Dec 2026)

- Audited the whole product myself (the list is in `venture/product/docs/debt-audit.md`): 22 findings in brittle parts, expensive shortcuts, thin tests, unsafe migrations, missing limits and drift.
- **Sprint 1 done, each with a test that failed first:**
  - D1: `ask_books` summed PKR and USD rows into one PKR total. Now one exact total per currency, abstaining when mixed.
  - D2: a signed but malformed WhatsApp body crashed the handler. Now ignored.
  - D3: ids came from a per-instance counter (`decision-1`), so two Worker isolates could write the same id for different rows. Now random.
  - D20: `CLAUDE.md` now lists the new folders and the rules the audit found living only in code.
- Triage proposed in `debt-plan.md` across three sprints, with five items accepted in writing and a revisit date.
- `.github/workflows/ci.yml`: type check, the full test suite (including the cross-tenant suite once it exists) and the tool-selection scorer test on every push and pull request.

## What I rejected from the audit, and why

- Nothing yet: I have not read the triage as final. The proposed triage is in `debt-plan.md` and I confirm or reject each item.

## What is not proven yet

- The CI workflow has not run on GitHub (it needs a push).
- Sprint 2 and 3 are planned, not done.
- The merge-blocking rule is a repository setting: my AI can't set it.

## NEEDS HUMAN (exactly what I must do)

1. Read the triage, reject any finding I think is wrong, and confirm the rest.
2. Push so CI runs; in the fork's settings make the check required before merging to `main`.
3. Approve the CLAUDE.md additions (or remove them).
4. Practice questions; commit, tag `step-28-done`, push.

## Gilsdorf rounds

- **Round 1 (my AI's review of this step's work): 9/10.** Strong: the three sprint-1 fixes are real (a money total, a crash, an audit-trail collision), each with a failing-first test, and the acceptable debt is written and dated. Below 10: the CI has not run and the triage is not yet confirmed by me.

## Practice questions

Pending: to be answered on my own.

## Reflection

Pending: three lines in my own words.
