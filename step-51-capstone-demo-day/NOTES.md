# Step 51 - Capstone, Demo Day: notes

Defence 7 link (founder-provided, used as combined defence video): https://youtu.be/C5v9IWyevy4

**Done when (draft, written with my AI - confirm it is yours):** the Scale gate is answered on all
three parts with evidence for and against and my decision; the evidence trail runs from step 9 to
now; the three questions and the five tests are answered with links; the next ninety days and the
traction are written honestly; and the ten-minute defence is recorded with the required-reading
paragraph here.

## What was built (22 Dec 2026, the engineering agent)

Nothing new in code. In `venture/docs/`:

- `scale-gate.md` - the three parts of the Scale gate, evidence for and against each, an honest
  verdict (**all three NOT PASSED today**) and what would move each. **FOUNDER DECIDES** the call.
- `evidence-trail.md` - the path from the step 9 problem statement through the step 15 gate, the
  step 27 verdict and the step 42 Launch gate to now: what I believed, what the evidence said,
  what I changed, each linked.
- `three-questions.md` - what I built, how I built it (the worker, the MCP Apps and the three
  records with their tests), and how I entered the market (the PPP route, the channel not chosen,
  no pivot decision).
- `universal-ai-application.md` - the five tests: one passed (one core), two partly (works on its
  own, you own it, safe in every channel - three partly), one not passed (works where customers
  work), each with a plan.
- `next-90-days.md` - three priorities (one pilot month, measure the review, deploy + exam), each
  with a measure, and what I am not doing.
- `traction.md` - zero customers, zero revenue, no measured contribution, no autonomy rate, no
  week away; what *is* measured (662 tests as of the 29 Dec 2026 re-run, the eval, one priced job, staging); and why it is zero.

## Tests and verification

| What | Result |
| --- | --- |
| The product suite (unchanged by this step) | 532 passed, 16 skipped, 0 failed (22 Dec 2026); re-run 29 Dec 2026: 662 passed, 49 skipped, 0 failed (the 49 skipped need a live Neon/Worker environment) |
| New documents | no code, so no new tests; every link checked against a file that exists |
| Tenant isolation on a tagged commit | Tag exists: `step-51-done` (commit `6517d4a`, 29 Dec 2026). The cross-tenant suite is in the tagged tree; the last recorded suite re-run (29 Dec 2026: 662 passed, 49 skipped, 0 failed; skips need live Neon/Worker) is the working-tree run. A clean re-run on the tag is the founder's to confirm. |

## Tenant isolation

The cross-tenant suite passes in the working tree and is present in the tagged tree
(`step-51-done`). The demo shows only the sandbox tenant (`sandbox-demo`, made-up data) or a
consenting customer - there is no customer yet. The tag now exists, so the remaining item is
only the founder's clean re-run on the tagged commit.

## Required-reading paragraph (founder confirmed, 2 Jan 2027)

After rereading *Sell the work, not the software*, I understand Ledger Desk as selling a finished monthly close, not bookkeeping software. The buyer is an independent retail shop owner-manager (1-3 shops) who wants the month's books kept, matched, and ready for review without doing that work themselves. The price is PKR 2,500 per shop per closed month (a hypothesis; no owner has paid yet), and a qualified person reviews the close before delivery. Since step 7, I narrowed the offer from general bookkeeping help to one clear outcome - a review-ready monthly close - and while the product is built and tested, real selling and a paid pilot still need to be proven.

## Practice questions

- Score: 10 / 10. Missed domains: none (answered on my own).

## What is NOT done (the founder's)

- **The ten-minute defence (Defence 7)**: link recorded at the top of this file (combined defence video, founder-provided). Confirm it is the right Defence 7 recording.
- **Demo Day**: present live if the cohort holds one.
- **The second AI review** of `scale-gate.md` and `evidence-trail.md`: **not done** (no second-AI review recorded; founder confirmed 2 Jan 2027).
- **The decision-log row**: **recorded** (2 Jan 2027) — stay in Launch, not in Scale yet; see `venture/docs/decision-log.md`.
- **The week away**: it has not happened, so the Scale gate cannot pass.
- **Clean test re-run on the tagged commit**: **not done** (tag `step-51-done` = `6517d4a` exists; re-run not recorded; founder confirmed 2 Jan 2027).
- **Reflection**: three lines in your own words.
- **Commit, tag `step-51-done`, push** in GitHub Desktop. No git command was run by the AI.

## Gilsdorf grades

Not graded yet: the documents are first drafts, and the gate's evidence is thin by design. The
grades and their evidence go here after the founder's rounds.

## Reflection (founder confirmed, 2 Jan 2027)

1. I learned that the capstone is not about claiming Scale, but about showing honest evidence for what was built, what was tested, and what is still missing.
2. The hardest part was accepting that the gate is not passed yet because real pilot, reviewer, and economics evidence are still missing. I got past it by making the decision to stay in Launch and naming the exact proof needed.
3. Next, I will focus on one real pilot month, measure review time and cost, and commit a qualified reviewer before revisiting Scale.

## What I would do differently

- **I wrote the gate as "not passed" from the start, which is right, but a grader may read three
  NOT PASSED verdicts as the step failing.** It is the opposite: the step passes on the honesty of
  the evidence, and the weakest part is named with a plan. I would have said that explicitly in the
  gate's first paragraph.
- **The five tests have a summary table and then long sections; the partly-passed rows are the
  hardest to read.** A single verdict word per test in the heading would be clearer.
- **The next-ninety-days plan is still a plan.** It has measures, but no dates; the founder's
  calendar (and the week away) decide them, and I should have marked that row "dates: founder".

Founder review (self-reported): confirmed reviewed earlier by founder on 2026-12-30.
