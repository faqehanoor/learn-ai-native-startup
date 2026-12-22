# Step 14: The Prototype as a Prop

**Done when (drafted with my AI, confirm it is yours):** `solution-concept.md` names the one core interaction, `venture/prototype/` runs from its README on synthetic data, five real sessions are recorded as behaviour (not opinions) in `prototype-sessions.md`, and `solution-concept.md` has a v2 with at least one change that came from watching.

## What I did (with my AI, 19 Dec 2026)

- `venture/docs/solution-concept.md`: the solution in a paragraph, the core interaction ("three questions about unclear transactions, answered in a minute, then the month close"), and what the prop leaves out.
- `venture/prototype/`: a small command-line prop with synthetic data only - `src/close.ts` (the interaction), `src/prop.ts` (run it), `data/sample-month.json`, a README, and `test/close.test.ts`. Tests written first: 6 pass, typecheck clean. One test failed first (my sample month has four unclear lines and a round asks three, so the fourth stays open); I fixed the test's expectation and made the prop say it honestly.
- `venture/evidence/prototype-sessions.md`: the template with the five sessions' fields, empty.
- 20 Dec 2026: a rehearsal with my AI playing an owner - **not one of the five, not evidence**. As the owner it guessed on MISC DEBIT (the options are bare codes, it did not know what 5100 means), wanted an "I don't remember" option, and was confused that a fourth unclear line (TRANSFER TO SAVINGS) stayed open after three questions. Hypotheses to watch in the real sessions: show the code's name, say how many unclear lines exist in total, add a "not sure" option.

- 20 Dec 2026: the five sessions (PS-01 to PS-05) are recorded in `venture/evidence/prototype-sessions.md` from my summary notes (the raw notes stay outside the repo, encrypted; the write-up adds nothing I did not write). `solution-concept.md` is v2 with four changes from watching: names with codes (the strongest, 2 of 5), a real "not sure" answer, outlet-level closes with a combined total, and a previous-month reference.

## What is not proven yet

- The v2 changes are hypotheses from five sessions, not validated findings; only the first has support from more than one or two people.
- The prop's questions are chosen by a simple rule, not by a model: that is intentional for a prop.
- The review time and cost from step 13 are still guessed.

## NEEDS HUMAN (exactly what I must do)

1. ~~Run five sessions~~ done 20 Dec (PS-01 to PS-05).
2. ~~Write solution-concept v2~~ done 20 Dec.
3. Gilsdorf round 2: accepted at 9/10 with the two gaps documented. ~~Remaining: reflection, then commit, tag `step-14-done`, push.~~ Reflection is written below and `step-14-done` exists (the tag's commit is the founder's to check in GitHub Desktop).

## Gilsdorf rounds

- **Round 1: 9/10.** Strong: the prop is deliberately small, runs with one command, uses synthetic data only, and its interaction is tested. Below 10: no session evidence yet.
- **Round 2: 9/10, accepted.** Strong: five sessions are recorded as behaviour with "said" kept apart, consent is per session, the write-up is anonymized (no name or business), and every v2 change cites the session IDs that showed it, with the weakest ones called hypotheses. Below 10: two gaps. (1) The v2 changes have not all been validated through another prototype round - the strongest one (names with codes) rests on three sessions, the rest on one each (`solution-concept.md`, "What changed in v2"). (2) The review line from step 13 (96% of the cost) is still guessed - the sessions show owners need help understanding categories, but not how long an expert's review takes (`venture/docs/first-price.md`). Evidence for the grade: `venture/evidence/prototype-sessions.md`, `solution-concept.md` v2, 6 prop tests passing. **Accepted at 9/10 under the method's documented-gap rule; both gaps stay open and are not resolved.**

## Practice questions

Practice: 10/10
Missed: none (answered on my own, all ten, before opening the answers)

## What I would do differently

**Draft written with my AI from this step's notes - confirm or rewrite in your own words.**

If I did this step again, I would test the four v2 changes in another round of sessions before treating them as findings, because only names-with-codes had support from more than one or two people. I would also measure how long an expert's review really takes, since the step 13 review line is still guessed. I would finish the three interviews that are still templates, and keep the two documented gaps open until they are closed.

## Reflection

### The three lines

- **What I learned:** Customer evidence can change the solution. I learned that shop owners do not manage bookkeeping alone, and people need to understand category names, not just accounting codes.
- **What was hard and how I handled it:** It was important to separate what participants said from what they actually did. I recorded their behaviour separately from their opinions so that positive comments were not mistaken for real product interest.
- **What I want to learn next:** I want to test the v2 changes with more participants and measure how much time an expert actually needs to review the work.

### The detail

- **What I learned from customer interviews:** I completed seven real interviews: INT-01, INT-02, INT-03, INT-05, INT-06, INT-07 and INT-08. INT-04, INT-09 and INT-10 are still templates, not completed interviews. One important finding was that bookkeeping is shared between employees, owners and accountants. Employees may maintain daily records, while owners verify information and accountants help with month-end work. Two interviewed owners reported paying approximately PKR 12,000 and PKR 15,000 per month for bookkeeping services (INT-03 and INT-05).

- **What I learned from the five prototype sessions:** Participants sometimes hesitated when they saw an accounting code without its descriptive name. PS-05 captured this clearly: "Code ke saath naam bhi hona chahiye". I also observed that multi-outlet owners looked for separate outlet records and a combined total (PS-02 and PS-04).

- **My strongest evidence:** Showing descriptive category names alongside codes has the strongest prototype support, appearing in three out of five sessions. No session showed the opposite behaviour. The monthly payments reported in INT-03 and INT-05 are also useful evidence of existing spending on bookkeeping services.

- **My weakest evidence:** Some v2 changes have support from only one or two sessions. Previous-month history appeared in PS-01 and PS-05, outlet summaries in PS-02 and PS-04, and the "not sure" option in PS-03. These findings need further testing. Expert review time and cost are still estimates, and the worker's accuracy also needs improvement: both tested models scored 2/5 on the held-out cases in Step 6.

- **How my solution changed from v1 to v2:** Based on the prototype sessions, I introduced four changes:
  1. Show category names alongside accounting codes.
  2. Include a "not sure" option so uncertain entries can remain open for review.
  3. Show separate month-end summaries for each outlet, along with a combined total.
  4. Include a reference to the previous month's records.

- **What surprised me:** I initially focused on the shop owner, but the interviews showed that employees and accountants are also part of the bookkeeping process. I was also surprised that participants looked for previous records and familiar information rather than focusing only on new features.

- **What remains unvalidated:** The four v2 changes have not yet been tested in another round. Expert review time is still guessed, the PKR 2,500 monthly price has not been validated, and three planned interviews remain incomplete. The worker's accuracy and agreement with a qualified human expert also need further testing.

- **Why I accepted Gilsdorf Round 2 at 9/10:** The five prototype sessions were documented using observable behaviour, with participants' comments recorded separately. The solution changes are linked to session IDs. However, two gaps remain: the v2 changes need another testing round, and actual expert review time has not been measured. I accepted the 9/10 score under the documented-gap rule. I have not treated either gap as resolved.

- **My next experiments:** I plan to test the v2 changes with another group of participants, paying particular attention to the "not sure" option and outlet summaries. I also want to conduct a timed expert review of a real, appropriately authorized bookkeeping case so that I can replace the 30-minute estimate with measured evidence.