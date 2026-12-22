Done when: both Part I mocks are sat once in one sitting each, timed and with every AI app closed; `work/sittings.md` and `work/missed-a.md` and `work/missed-b.md` record every sitting and every miss by number, objective and section with no question text; the Part I readiness gate was written and committed in `work/booking.md` before Mock B; and `work/booking.md` reports my result against every gate line and the booking decision I recorded in the decision log.

<!-- Draft sentence from your AI co-founder: rewrite it in your own words and put the decision in your decision log yourself. -->

# Step 54 notes: Timed Practice and Booking

## What exists

Scaffolding and a tally tool placed in this step's `work/` folder, ready for you. None of it contains your scores, your answers or any mock question content.

- `work/exam-day.md`: empty plan skeleton (identification, what will be closed and put away, where you will sit, pacing checkpoints, handling a question you can't answer, the last ten minutes, checked against guide section 10).
- `work/sittings.md`: empty table for every timed sitting (your two diagnostics, Mock A and Mock B) with date, time taken, total and each domain's percentage.
- `work/missed-a.md` and `work/missed-b.md`: empty tables for your miss logs (question number, domain, objective, section to re-read, why the option you chose was tempting in your own words, what you revised). Never the question or its options.
- `work/booking.md`: empty booking decision file. It carries the four Part I readiness-gate lines as an empty table for your targets and results, with a note that the targets must be committed before you sit Mock B; plus sections for your options, your decision, where you checked the schedule, fee and delivery, and what you will do if you don't pass.
- `work/sittings.example.json`: one example row with made-up numbers, clearly labelled as an example. It shows the shape the tally tool reads.
- `work/tally.mjs`: a zero-dependency Node script. Run `node step-54-timed-practice/work/tally.mjs` to read `work/sittings.json` and print, per sitting, the total percentage and each domain's percentage; then check the Part I readiness gate (Mock A 75% or better, Mock B 80% or better, every domain on Mock B 70% or better, both mocks 180 minutes or fewer) and print `PASS` or the lines that fail. Its `--self-test` runs built-in fixtures (one passing case and three failing cases) and exits non-zero if any fails. It stores scores only; it reads no mock file and contains no question content. Copy `work/sittings.example.json` to `work/sittings.json`, replace the example row with your own sittings (name the two mocks exactly `Mock A` and `Mock B`), and re-run it after each sitting.

The `mock-a/` and `mock-b/` folders are untouched and must stay that way. No AI, including your co-founder, may read them or be shown any mock question.

## Founder-only list (the AI must not fill these)

- `work/exam-day.md`: your exam-day plan, written without AI.
- Both timed sittings: Mock A and Mock B, each sat once, timed, with every AI app and browser tab closed (or in the practice-questions skill's timed mode). No AI sees a mock question.
- `work/sittings.md` (and `work/sittings.json` if you use the tally tool): your own sitting numbers.
- `work/missed-a.md` and `work/missed-b.md`: your own reasons for each miss, in your words, with no question text.
- `work/booking.md`: the targets you set before Mock B, your result against each line, your options, and your booking decision.
- `venture/docs/decision-log.md`: the booking decision, marked as yours.
- `NOTES.md`: your "Done when" sentence, your two mock scores, your Gilsdorf grades and hours, and the three reflection lines.

## For the founder

1. **Plan exam day.** Write `work/exam-day.md` yourself, without AI, using the step 54 instructions and section 10 of the exam guide. Use the same plan for both mocks so exam day is a rehearsal you have already run twice.
2. **Sit Mock A.** On a clear day, close every AI app and browser tab, set a 180-minute timer, sit the mock in one go following your plan, and score it when the timer ends. Start `work/sittings.md` with your two diagnostics from steps 52 and 53 and Mock A: date, total, time taken and each domain's score. Add the same numbers to `work/sittings.json` and run the tally tool if you wish.
3. **Learn from Mock A's misses.** Write `work/missed-a.md` for every missed question (number, domain, objective, section to re-read, why the option you chose was tempting, never the question text). For each domain under 70% and each objective with two or more misses, go back to step 53's method: re-read the section, do a new case drill, and explain it to the skeptical examiner again. Add what you did to `missed-a.md`.
4. **Set the gate before Mock B.** At least three days after Mock A, write the readiness gate's targets at the top of `work/booking.md`, fill in and commit it in GitHub Desktop (`step-54: gate set`), and only then sit Mock B. It must be committed before you sit Mock B, so a good or bad day can't move it.
5. **Sit Mock B.** Sit it exactly as you sat Mock A, on a day at least three days after Mock A. Score it, add it to `work/sittings.md` (and `work/sittings.json`), run the tally, and write `work/missed-b.md` the same way as `missed-a.md`.
6. **Make your booking decision.** Write the rest of `work/booking.md` yourself: your result against each of the four gate lines, at least two options (for example, book the next published sitting, or revise for two more weeks and re-sit Mock B), the option you chose and why, where you looked up the current schedule, fee and delivery (link it), and what you will do if you don't pass (the retake waits in guide section 10; note they are proposed until Panaversity confirms them). Record the decision in `venture/docs/decision-log.md` as yours and commit it (`step-54: design call`) before asking your co-founder.
7. **Talk it through with your co-founder.** Use the prompt in step 54's instruction 7 to have your decision tested against the gate before you pay for anything. Record your final choice in the decision log, marked as yours.
8. **Dr. Gilsdorf rounds and second AI.** Run your graded rounds and note the grades, plus any second-AI review, in `NOTES.md`.
9. **Reflection.** End `NOTES.md` with the three reflection lines in your own words: what you learned, what was hard and how you got past it, and what you will learn next on your own.
10. **Commit and tag.** In GitHub Desktop, check that `mock-a/` and `mock-b/` are unchanged and no mock question text was copied anywhere, read the whole diff, commit as `step-54: <what you did>`, tag `step-54-done` in History, and push origin. Never open a pull request to the academy repo.

## What I would do differently

- Let the tally tool read `work/sittings.md` directly instead of asking you to keep a second `work/sittings.json` in step, so the numbers are entered only once.
- Ask before writing whether the founder wants an empty `sittings.json` created from the example, so the first run of the tool does not fail on a missing file.
- Add a tiny printed reminder in the tool's normal output that names the mock rows it used, so a renamed row can't silently fall out of the gate check.
- Keep the skeleton files even plainer (heading list only) and put all guidance in this `NOTES.md`, so nothing in `work/` could be mistaken for the founder's own plan.
