# Step 52 - Know the Exam: notes

**Done when (draft, written with my AI - confirm it is yours):** the exam facts, the blueprint,
my practice answers, the patterns, diagnostic 1 and the baseline are written by me, and the
scorer I own turns my answers into a readiness report by step, domain and objective.

## What was built (22 Dec 2026, the engineering agent)

The step's AI-side work is the **scorer**, in `step-52-know-the-exam/exam/scorer/`:

- `src/keys.ts` - parses the `### Answers` section of each step README: the step, the question, the key (one letter, or two for choose-two, normalised to sorted uppercase) and the objective from the `*Domain d, <domain> (x.y <objective>).*` line. Each row is Zod-validated; a row that does not match is collected as a parse problem, never guessed.
- `src/answers.ts` - parses my answer file (`exam/my-answers.md`): lines like `7.3: A` or `7.2: B, D`, with an optional step prefix. A malformed line is reported, not guessed.
- `src/score.ts` - scores by step, domain and objective; a choose-two answer is right only when both letters match in any order; unanswered steps are **missing**; writes `readiness.md`.
- `src/diagnostic.ts` - draws a 35-question diagnostic from steps 1-51 with domain counts 2, 4, 2, 17, 3, 2, 4, 1 for domains 1-8, using a small seeded PRNG (no `Math.random`), writing `diagnostic-<seed>-questions.md` with the questions and options copied from the READMEs, renumbered, and **no answers or explanations**; it also scores my answers to a diagnostic by domain.
- `src/cli.ts` and the scripts in `package.json` (`test`, `typecheck`, `score`, `diagnostic`, `score-diagnostic`).
- `test/` - 36 tests in 4 files: a choose-one key, a choose-two key in either order, a missing step, a malformed answer line reported, a malformed answer-section row reported, domain counts summing to 35, the same seed giving the same set, and no answer leaking into the generated questions.
- `README.md` - how to run each command and what it writes.

I also ran `npm run score` once, which wrote `exam/readiness.md` (0 of 542 answered, 51 steps missing): that is the correct output with no answers yet and proves the missing-step path does not crash.

### Founder-owned files (skeletons only, as the step requires)

`exam-facts.md`, `blueprint.md`, `my-answers.md`, `patterns.md`, `diagnostic-1.md` and
`baseline.md` each start with the bold line **"TO BE WRITTEN BY THE FOUNDER - the AI must not fill
this file"** and hold only the required headings, the table columns and (for `my-answers.md`) the
answer format. They are empty on purpose: the exam facts and my own answers are mine.

## Tests and verification

| What | Command | Result |
| --- | --- | --- |
| The scorer's tests | `npm test` in `exam/scorer` | **36 passed** (4 files) |
| TypeScript | `npm run typecheck` | clean |
| The score command | `npm run score` | wrote `readiness.md` with 51 missing steps, no crash |

## For the founder (do not let the AI do these)

1. Read `docs/pcsf-f-exam-guide.md` and fill `exam-facts.md` **without AI**.
2. Fill `blueprint.md` (each objective, the steps that practised it, the evidence in the fork, and your rating) and `patterns.md` (the guide's sample questions and the patterns from your practice questions).
3. Answer the practice questions of steps 1-51 in `my-answers.md`, then run `npm run score` and read `readiness.md`.
4. Sit the 35-question diagnostic without AI: `npm run diagnostic -- --seed <n>`, answer it, then `npm run score-diagnostic`. Fill `diagnostic-1.md` and `baseline.md` from it.
5. The decision-log row: what you will revise first, and why (step 53's plan).
6. Reflection: three lines in your own words.
7. Commit, tag `step-52-done`, push in GitHub Desktop. No git command was run by the AI.

## Gilsdorf grades

Not graded yet. The scorer is verified by its tests; the documents are the founder's.

## What I would do differently

- **The scorer assumes the READMEs' answer format is stable.** A step whose answer block drifts will show as a parse problem - which is honest, but it means the first score run may need a few rows fixed by hand.
- **`readiness.md` counts 542 questions**, the number parsed from the READMEs, not the 540 the academy's notes mention. I trust the parsed count and report it; the difference is two questions and worth a look, not a silent adjustment.
- **The diagnostic seed is a flag with no default that I documented.** A founder in a hurry can forget it; a required argument with a clear error is better than a silent default.
