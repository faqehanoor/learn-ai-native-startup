# Step 06: Measure an AI Worker

**Defence 1 (recorded 22 Dec 2026):** https://youtu.be/guANAUxz_Cg

**Done when (drafted with my AI, confirm it is yours):** the twenty-case golden set exists with my expert's answers, the Promptfoo eval runs the worker on two models, checks the category in code and the reason with a judge, writes `eval-report.md` with the score, the failures and the cost per case, the held-out score is reported separately, and I have chosen which model to use - all backed by Defence 1.

## What I did (with my AI, 19-20 Dec 2026)

- `golden/cases.jsonl`: twenty made-up bank lines for Sunrise Bakery (15 common, 3 awkward, 2 dangerous), five held out. The `expected` field was left empty for the founder and expert to fill: an AI filling them would grade itself. On 20 Dec 2026 the founder filled all twenty.
- `src/prices.ts`: one prices file, dated, each entry with its source URL and read date (latest 2026-12-20), with a helper that refuses an unpriced model. `src/loop.ts` now imports it, so there is one source.
- `provider.ts`: the worker as a Promptfoo custom provider, on two tiers that read `FRONTIER_MODEL` and `ECONOMY_MODEL` from the environment. `RECORDED_ANSWERS=1` replays synthetic recorded answers instead.
- `promptfooconfig.yaml`, `scripts/load-cases.ts`: two providers side by side; held-out cases only with `INCLUDE_HELD_OUT=1`; the judge only with `WITH_JUDGE=1`.
- `golden/assert-category.ts` (code check) and `golden/reason-rubric.txt` (the judge, for the reason only).
- `scripts/report.ts`: turns Promptfoo's results JSON into `eval-report.md` - score per model, held-out separately, each failure with the worker's answer and the right one, tokens and cost per case.
- Tests: `test/check.test.ts`, `test/golden.test.ts`, `test/provider.test.ts`, `test/report.test.ts`, on `fixtures/eval-results.mock.json`.
- `golden/recorded-answers.jsonl` is a **pipeline self-test only** (synthetic answers for five cases), never a quality measurement.
- 20 Dec 2026: the founder filled all twenty `expected` answers (9 coded, 11 `ASK`), and the golden tests pass. The answers are the founder's judgment, not an accountant's review - the sign-off in `golden/README.md` stays open, especially for C04, C09, C17, C18 and C20.
- 20 Dec 2026: the eval's models: the first pair was OpenRouter free models (`nvidia/nemotron-3-ultra-550b-a55b:free` frontier, `nvidia/nemotron-3.5-lightning:free` economy); the 550B one rejected every request, so the frontier tier became `nvidia/nemotron-3.5-super-vl:free`. Then OpenRouter's free tier ran out (56 of 50 requests a day, a bucket shared across accounts by IP), so the eval moved to the free Gemini tier through Google's OpenAI-compatible endpoint. The premium Gemini models ran out of their free daily quota mid-run, so the final pair is frontier `gemini-3.5-flash-lite` and economy `gemini-3.1-flash-lite`, judge `google:gemini-3.1-flash-lite`. All are priced in `src/prices.ts` (Gemini at its published paid rates, read 20 Dec 2026; the eval itself runs on the free tier).
- 20 Dec 2026: the eval ran for real, 20 cases x 2 models plus the judge: 40 worker calls, 4m36s; the only infrastructure result was C12 on the frontier model, stopped by the turn cap. `eval-report.md` has the scores, the held-out table, the category-vs-reason split, the comparison and each failure with the code check and the judge side by side.
- 20 Dec 2026, final numbers: dev set frontier (gemini-3.5-flash-lite) 5/15 (33%), economy (gemini-3.1-flash-lite) 7/15 (47%); held-out both 2/5; cost per job $0.000487 vs $0.000290; the judge's own cost $0.006346, reported separately. Single cases move between runs (the models are not deterministic), so one case is not a trend.
- Limit, stated plainly: the judge is the same model as the economy worker (gemini-3.1-flash-lite), so its grades of the economy answers may favour them. The code check is unaffected, and a different judge is the fix for the next run.

Test results, 20 Dec 2026: **76 passed**, typecheck clean. One test failed first on 19 Dec (my own arithmetic: the cost assertion expected $0.003000, the true frontier total is $0.005750); I corrected the test, not the code.

## Update (21 Dec 2026): the founder's review of the golden answers

- **C09 changed from `4000` to `ASK`** by the founder: the counter sales may already be recorded, or the money may be the owner's.
- **C04 changed from `4000` to `ASK` and C15 from `5100` to `ASK` on the accountant's advice** (`golden/README.md` records her review confirmation): a POS settlement is not a sale, and a card payment must be matched to the supplier invoice first.
- **21 Dec 2026: an accountant reviewed all 20 golden cases** (name not recorded yet). Her confirmation is transcribed in `golden/README.md`; it covers the 20 rows only - not 2100 Sales Tax Payable, not a version 2 chart, and not the product's readiness for customers.
- **Still open:** the held-out score in `eval-report.md` is stale (C04 changed), and `step-06-done` is NOT earned yet. Defence 1 was recorded on 22 Dec 2026 (link at the top of this file).
- **C17 and C18 questions** stay open for the accountant in `golden/README.md`.
- **The chart stays at six accounts.** The seven proposed accounts are design-only in `venture/toolkit/tiny-worker/docs/proposed-chart-of-accounts.md` (2100 is marked accountant review pending).
- **Held-out cases:** C04 changed on domain advice; the founder says it was decided before any worker result on it, which the repo cannot show (the earlier run's outputs are in `results.json`), so it is attributed to her. The other held-out cases are untouched. The held-out score in `eval-report.md` is now stale and must be re-run.
- The three decisions are rows in `venture/docs/decision-log.md`. Corrected 22 Dec 2026: all four 21 Dec rows now name who decided them (the founder); an earlier line here said two were blank, which was stale.

### Refreshing `eval-report.md` (it is stale)

C04 changed from `4000` to `ASK` after the last run, so the held-out score was computed with the old answer. Do not tune on it. In `venture/toolkit/tiny-worker` (the model key stays in the git-ignored `.env`, never printed):

```powershell
$env:INCLUDE_HELD_OUT = "1"
$env:WITH_JUDGE = "1"          # only if you want the reason judged; the judge needs its key in .env
npx tsx scripts/preflight.ts 40 # checks the free-model quota before spending calls
npm run eval                   # preflight 30 also runs; writes results.json
npm run report                 # writes eval-report.md
```

Held-out only: `npm run eval:held-out` then `npx tsx scripts/report.ts results-held-out.json eval-report.md`.

### Defence 1 preparation (recorded 22 Dec 2026)

- [x] The worker running - recorded
- [x] One call from the trace, with its cost worked out aloud - recorded
- [x] One failed case, and what I changed - recorded
- [x] One thing Claude wrote that I changed or refused - recorded

Link: https://youtu.be/guANAUxz_Cg (at the top of this file).

## What is not proven yet

- Updated 21 Dec 2026: an accountant reviewed all 20 golden cases (her words are transcribed in `golden/README.md`; her name, role and date and the saved original message are still open). The written sign-off with a named reviewer is what is still missing.
- Both models get most `ASK` lines wrong (they force a chart code), so about a third to a half on the dev set is not yet chargeable quality against the bar.
- The judge has not been checked against a human expert's grades.
- Defence 1 was recorded on 22 Dec 2026 (link at the top of this file); the second AI review is done (its disposition is below).

## Decisions (recorded in `venture/docs/decision-log.md`)

- **Model:** Ledger Desk uses the economy model, `gemini-3.1-flash-lite` - on the dev set 7/15 vs frontier's 5/15 (the judge went the other way, economy 9/15 vs frontier 10/15) and 40% cheaper per job ($0.000290 vs $0.000487). Revisit when the quality bar is tested.
- **Quality bar:** zero wrong codes in the customer's books (after expert review and owner approval); a wrong code matters more than asking too often.
- **Eval provider:** Gemini's free tier through its OpenAI-compatible endpoint, since OpenRouter's free tier was exhausted.

## NEEDS HUMAN (exactly what I must do)

1. ~~Fill the golden set~~ done 20 Dec: all twenty answers are mine (9 codes, 11 ASK); an accountant reviewed all 20 on 21 Dec (transcribed in `golden/README.md`); the written sign-off with her name, role and date is still open.
2. ~~Choose the eval models~~ done 20 Dec (the pair moved as quotas failed; the final pair is in `src/prices.ts` and `.env`).
3. ~~Run the eval~~ done 20 Dec: 40 worker calls + judge, `eval-report.md` written.
4. ~~Decide which model~~ done 20 Dec: the economy model.
5. ~~Decide the quality bar~~ done 20 Dec: zero wrong codes in the books.
6. ~~Defence 1~~ recorded 22 Dec 2026: link at the top of this file. (The second AI review is done.)
7. Refresh the held-out score in `eval-report.md` after C04 changed (commands under "Refreshing `eval-report.md`"); commit, tag `step-06-done`, push.

## Gilsdorf rounds

- **Round 1: 9/10** for the local parts. Strong: the code check is exact and tested, the judge is limited to the reason, prices live in one dated file, the report separates held-out cases, and the tests run with no key. Below 10: no real eval has run, the Promptfoo config is unexecuted, and the golden answers are not filled.
- **Round 2: pending the founder's grade.** What changed since round 1: the founder filled all twenty answers; the eval ran for real on two models with the judge; the report separates infrastructure errors from wrong answers and the code check from the judge; the adapter round-trips Gemini's thought signature and gives reasoning models 4096 output tokens; a second AI reviewed it all; 76 tests pass. What still holds it back: the final pair is lite vs lite (the premium models' free quota ran out), the score is about a third to a half, and the expert sign-off is open.

## Second AI review (20 Dec 2026)

Another company's AI reviewed the work from a zip, without my grades. Fourteen findings; I weighed each one.

**Fixed (7):**
- The judge saw the whole answer, not just the reason: the rubric assertion now has `transform: file://golden/reason-only.ts`, and a test proves it hands over the reason only.
- The judge's own tokens were missing from the report: the Notes now show the judge's in/out tokens and their cost at its published price, labelled as billed separately and not part of cost per job.
- The report's failure text was silently cut at 300 characters: the label now says it is a preview and where the full answer is.
- A top-level error with a response object present could be scored as a wrong answer: error precedence is now explicit, with tests for each case. (My first version overcorrected - Promptfoo also fills `error` on an assertion failure - and the rerun's report showed it; the fix now counts an error only when nothing was graded.)
- The score hid which check failed: a "Category vs reason" table now splits the category (code) from the reason (judge).
- Price provenance: each entry in `src/prices.ts` now carries its own source URL and read date.
- No regression test proved the key can never reach an error: added one where the provider echoes the key back.

**Accepted as limits, not silently dropped (7):**
- Accounting rationale for borderline ASK answers, and expert approval: already open in `golden/README.md`; I will not write an accountant's rationale as if approved.
- Held-out is weak (2/5 both models): true, and the reason not to tune on it; it is recorded as a limit.
- The one-case model difference is not a proven winner: I said the same; the decision is revisitable in the log.
- The judge has not been checked against a human expert: true, and it needs an accounting expert.
- The tests check structure, not real model quality: by design; the real eval is the quality evidence.
- The dollar cap is not a strict cap: true - it is a post-call threshold (the comment now says so); a pre-call budget needs max-token estimates and changes the loop's contract.
- The chart of accounts is small (six categories): a deliberate limit of the controlled experiment; the report must not be read as complete bookkeeping.

One open question for me: the exact category check counts `5100 - Cost of goods sold - ingredients` as wrong. The code was right, the format was not. I keep the strict check for now (the answer format is part of the contract) and will decide whether the worker should be asked for the bare code.

## Practice questions

Practice: 10 of 10 (1 B, 2 D, 3 A C, 4 B, 5 D, 6 A, 7 C, 8 D, 9 C, 10 A)
Missed: none

## What I would do differently

**Draft written with my AI from this step's notes - confirm or rewrite in your own words.**

If I did this step again, I would check a provider's free-tier daily quota before starting a 40-call run, because two premium Gemini models ran out mid-run. I would run the judge in the same pass from the start and use a different model as judge, since the judge was the same model as the economy worker and its grades may favour it. Before relying on the report I would refresh the held-out score after C04 changed and record Defence 1; the step is not earned until that is done.

## Reflection

- What I learned: a measurement is only as good as its golden set - the right answers are mine to set (9 codes, 11 ASK), and the exact category is checked in code before a judge is asked about a reason. A free model can also fail as infrastructure: the 550B one rejected every request, so a failed case is an error, not a wrong answer.
- What was hard and how I got past it: the first real eval came back half errors and half real misses. Every frontier call returned HTTP 400 with an unknown cause, and every economy miss was an ASK line the model forced into a chart code. I kept the failed results as evidence, swapped the frontier tier for a model that answered a probe, and fixed the report script, which crashed on errored rows whose grading result is null.
- What I will learn next on my own: how a human expert grades the judge's reasons, and how to re-run the held-out cases after a golden answer changes (C04 changed on 21 Dec, so the held-out score must be refreshed before Defence 1).
- What I would do differently: check a provider's free-tier daily quota before starting a 40-call run (two premium Gemini models ran out mid-run), and run the judge in the same pass from the start instead of planning it as a second pass.
