Done when: every objective in `exam/plan.md` has its before-and-after evidence in `exam/progress.md` — a case drill diagnosed before opening its sealed answer, a fault drill found without AI on a deleted `drill/` branch where the objective is about the build, an examiner note, one gap built in `venture/` with its blueprint row updated, and diagnostic 2 — and the reflection is written.

<!-- Draft sentence from your AI co-founder: rewrite it in your own words and put the decision in your decision log yourself. -->

# Step 53 notes: Revise Your Weak Domains

## What exists

Scaffolding and drafts placed in this step's `exam/` folder, ready for you. Nothing here is your diagnosis, your plan or your scores.

- `exam/plan.md`: an empty table for your revision plan (objective, domain, order, drill type, "Done when" line).
- Case drills, written by your co-founder as drafts in `exam/drills/`, each with a made-up startup in another field, one exhibit, one serious flaw and one harmless detail that looks suspicious:
  - `case-4.6.md` — objective 4.6 The Three Governed Records (field: veterinary clinics). Sealed answer: `answers/case-4.6-answer.md`.
  - `case-4.7.md` — objective 4.7 Multi-Tenant Data on Neon and Better Auth (field: small construction firms). Sealed answer: `answers/case-4.7-answer.md`.
  - `case-4.8.md` — objective 4.8 The Product as an MCP Connector (field: independent coffee roasteries). Sealed answer: `answers/case-4.8-answer.md`.
  - The objective names and numbers are the exam guide's exact ones. The step prompt's shorthand ("Tenant Isolation on Neon", "The MCP Connector") maps to guide objectives 4.7 and 4.8.
  - Each case ends with "What is wrong, and what should the founder do?" and a marked blank space for your diagnosis. The flaw, why it matters, the fix, the harmless detail and the step whose Key concepts it rests on are only in the separate answer file. Do not open the answer file until your diagnosis is written.
- Templates in `exam/drills/`: `_template-case.md`, `_template-fault.md`, `_template-examiner.md` (empty headings and columns only).
- Empty skeletons with the founder-only line: `exam/gap.md`, `exam/diagnostic-2.md`, `exam/progress.md`, `exam/examiner.md`.

The case drills are drafts from an AI domain expert, not evidence. If a sealed answer contradicts the exam guide or the step it names, the guide and the step win; note it.

## Founder-only list (the AI must not fill these)

- `exam/plan.md`: which objectives you revise, their order, each drill type and each "Done when" line.
- `exam/drills/case-*.md`, the `## Your diagnosis` section: your diagnosis, written on your own before opening the sealed answer, and your notes on what you missed.
- `exam/drills/fault-*.md`: how you found the planted fault without AI, how long it took, the fix you would make, and the deletion of the branch.
- `exam/examiner.md`: your answers to the skeptical examiner, in your own words.
- `exam/gap.md` and the evidence you build in `venture/`, plus the updated row in `step-52-know-the-exam/exam/blueprint.md`.
- `exam/diagnostic-2.md`: your score by domain and time taken on the second timed diagnostic.
- `exam/progress.md`: your before-and-after evidence and whether each objective is done.
- `NOTES.md`: your "Done when" sentence, what moved, your Gilsdorf grades and hours, and the three reflection lines.
- `venture/docs/decision-log.md`: the revision plan as your decision, with the options you weighed.

## For the founder

1. **Plan.** Write `exam/plan.md` yourself, starting from your step 52 `exam/baseline.md` and missed objectives. Record the plan in `venture/docs/decision-log.md` as yours, and commit it (`step-53: design call`) before asking your co-founder for anything.
2. **Case drills.** For each objective in your plan, in order: read its `case-<objective>.md` (the three drafts are 4.6, 4.7 and 4.8; add more if your plan needs them). Write your diagnosis under the case first, on your own, with the answer file closed. Then open `answers/case-<objective>-answer.md`, note what you got right, what you missed and whether you fell for the harmless detail, and what you will re-read.
3. **Fault drills on `drill/` branches.** For each objective in your plan that is about how the product is built, ask your co-founder for a fault planted on a throwaway branch named `drill/<objective>` from main (the prompt is in step 53's instruction 4). Then, without AI, find the fault from the symptom, tests, logs and diff; write `exam/drills/fault-<objective>.md` (how you found it, how long it took, your fix); open `answers/fault-<objective>-answer.md`; switch back to main and delete the branch in GitHub Desktop. Confirm no `drill/` branch is left, local or pushed.
4. **Examiner sessions.** For each objective, start a fresh session with the skeptical examiner prompt from step 53's instruction 5. Answer from memory with no notes. Write the question that hurt most and your better answer in `exam/examiner.md`.
5. **The gap to build.** Pick one objective your step 52 blueprint marked "none found" or "not practised", and build its evidence for real in `venture/` on a normal branch, with the step's tests and normal review. Write `exam/gap.md` (objective, what was missing, what you built, the file that proves it), confirm the cross-tenant suite still passes if the product was touched, and update the objective's row in step 52's `exam/blueprint.md`.
6. **Diagnostic 2.** On another day, run step 52's scorer for a new diagnostic with a different seed, close every AI app, and sit the 35 questions in 55 minutes. Write `exam/diagnostic-2.md` yourself with the score by domain, time taken, and any questions that slowed you.
7. **Progress.** Write `exam/progress.md` yourself: for each objective in your plan, the evidence before (step 52 rating, misses, diagnostic 1) and after (case drills, fault drills, examiner session, diagnostic 2), and whether it is done by the "Done when" line you set. Send an objective that is not done back into the plan with a new drill; update your decision log if the plan changes.
8. **Talk it through with your co-founder** using the prompt in step 53's instruction 9: let it check for objectives marked done on weak evidence. Don't ask it to tell you whether you are ready. Record any decision in the decision log, marked as yours.
9. **Dr. Gilsdorf rounds and second AI.** Run your graded rounds before the commit, note the grades, and record any second-AI review in `NOTES.md`.
10. **Reflection.** End `NOTES.md` with the three reflection lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own.
11. **Commit and tag.** In GitHub Desktop, read the whole diff (no secrets, no real people's details, no customer data, no mock questions), commit as `step-53: <what you did>`, tag `step-53-done` in History, and push origin. Never open a pull request to the academy repo.

## What I would do differently

- Ask the founder for their step 52 baseline and chosen fields before drafting any case drill, so the cases can lean toward the objectives and mistakes that actually held them back.
- Build a one-page check for myself before writing each case: exactly one serious flaw, one harmless detail that is clearly correct once you know the rule, and a word count near 150 for the startup paragraph.
- Link the answer files to the exact step sections from the start, so the founder lands on the Key concepts rather than the whole README.
- For the templates, ask the founder whether they want per-objective copies generated automatically rather than copying a template by hand.
